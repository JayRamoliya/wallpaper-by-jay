import React, { useEffect, useImperativeHandle, useRef } from 'react';

export interface WaterRippleHandle {
  disturb: (normX: number, normY: number) => void;
  release: () => void;
}

interface WaterRippleOverlayProps {
  imgRef: React.RefObject<HTMLImageElement | null>;
  initialPoint: { x: number; y: number } | null;
  onSettled: () => void;
}

const SIM_WIDTH = 210;
const SIM_HEIGHT = 280;
const DROP_RADIUS = 5;
const DROP_STRENGTH = 420;
const FADE_DURATION_MS = 380;

export const WaterRippleOverlay = React.forwardRef<WaterRippleHandle, WaterRippleOverlayProps>(
  ({ imgRef, initialPoint, onSettled }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const disturbFnRef = useRef<((nx: number, ny: number) => void) | null>(null);
    const releaseFnRef = useRef<(() => void) | null>(null);

    useImperativeHandle(
      ref,
      () => ({
        disturb: (nx: number, ny: number) => {
          disturbFnRef.current?.(nx, ny);
        },
        release: () => {
          releaseFnRef.current?.();
        },
      }),
      [],
    );

    useEffect(() => {
      const canvas = canvasRef.current;
      const img = imgRef.current;
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) {
        onSettled();
        return;
      }

      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) {
        onSettled();
        return;
      }

      canvas.width = SIM_WIDTH;
      canvas.height = SIM_HEIGHT;

      // Snapshot the loaded image cropped identically to CSS object-cover object-center
      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = SIM_WIDTH;
      srcCanvas.height = SIM_HEIGHT;
      const srcCtx = srcCanvas.getContext('2d');
      if (!srcCtx) {
        onSettled();
        return;
      }

      let srcData: Uint8ClampedArray;
      try {
        const srcAspect = img.naturalWidth / img.naturalHeight;
        const dstAspect = SIM_WIDTH / SIM_HEIGHT;
        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;

        if (srcAspect > dstAspect) {
          sw = img.naturalHeight * dstAspect;
          sx = (img.naturalWidth - sw) * 0.5;
        } else if (srcAspect < dstAspect) {
          sh = img.naturalWidth / dstAspect;
          sy = (img.naturalHeight - sh) * 0.5;
        }

        srcCtx.drawImage(img, sx, sy, sw, sh, 0, 0, SIM_WIDTH, SIM_HEIGHT);
        srcData = srcCtx.getImageData(0, 0, SIM_WIDTH, SIM_HEIGHT).data;
      } catch {
        // Gracefully abort if image pixels cannot be read (e.g. tainted cross-origin image)
        onSettled();
        return;
      }

      const outImageData = ctx.createImageData(SIM_WIDTH, SIM_HEIGHT);
      const outData = outImageData.data;
      const size = SIM_WIDTH * SIM_HEIGHT;

      let prevBuf = new Int32Array(size);
      let currBuf = new Int32Array(size);

      let rafId = 0;
      let isReleased = false;
      let releaseStartTime = 0;
      let lastDisturbX = -1;
      let lastDisturbY = -1;
      let lastDisturbTime = 0;
      let isDisposed = false;

      const dropRipple = (cx: number, cy: number, radius: number, strength: number) => {
        const rSq = radius * radius;
        const minX = Math.max(1, cx - radius);
        const maxX = Math.min(SIM_WIDTH - 2, cx + radius);
        const minY = Math.max(1, cy - radius);
        const maxY = Math.min(SIM_HEIGHT - 2, cy + radius);

        for (let y = minY; y <= maxY; y++) {
          const dy = y - cy;
          const rowOffset = y * SIM_WIDTH;
          for (let x = minX; x <= maxX; x++) {
            const dx = x - cx;
            const distSq = dx * dx + dy * dy;
            if (distSq <= rSq) {
              const falloff = 1 - Math.sqrt(distSq) / radius;
              prevBuf[rowOffset + x] += Math.round(strength * falloff * falloff);
            }
          }
        }
      };

      const renderStep = (now: number) => {
        if (isDisposed) return;

        let maxEnergy = 0;

        // Swap wave buffers
        const temp = prevBuf;
        prevBuf = currBuf;
        currBuf = temp;

        // 1. Propagate 2D concentric water waves
        for (let y = 1; y < SIM_HEIGHT - 1; y++) {
          const row = y * SIM_WIDTH;
          for (let x = 1; x < SIM_WIDTH - 1; x++) {
            const i = row + x;
            let wave =
              ((prevBuf[i - 1] + prevBuf[i + 1] + prevBuf[i - SIM_WIDTH] + prevBuf[i + SIM_WIDTH]) >>
                1) -
              currBuf[i];
            wave -= wave >> 4; // Smooth damping
            currBuf[i] = wave;

            const absWave = wave < 0 ? -wave : wave;
            if (absWave > maxEnergy) {
              maxEnergy = absWave;
            }
          }
        }

        // 2. Render displaced pixels with subtle liquid specular highlight
        for (let y = 0; y < SIM_HEIGHT; y++) {
          const row = y * SIM_WIDTH;
          const safeY = y > 0 && y < SIM_HEIGHT - 1;
          for (let x = 0; x < SIM_WIDTH; x++) {
            const i = row + x;
            const p = i * 4;

            if (!safeY || x === 0 || x === SIM_WIDTH - 1) {
              outData[p] = srcData[p];
              outData[p + 1] = srcData[p + 1];
              outData[p + 2] = srcData[p + 2];
              outData[p + 3] = 255;
              continue;
            }

            const dx = (currBuf[i - 1] - currBuf[i + 1]) >> 5;
            const dy = (currBuf[i - SIM_WIDTH] - currBuf[i + SIM_WIDTH]) >> 5;

            if (dx === 0 && dy === 0) {
              outData[p] = srcData[p];
              outData[p + 1] = srcData[p + 1];
              outData[p + 2] = srcData[p + 2];
              outData[p + 3] = 255;
            } else {
              let sx = x + dx;
              let sy = y + dy;
              if (sx < 0) sx = 0;
              else if (sx >= SIM_WIDTH) sx = SIM_WIDTH - 1;
              if (sy < 0) sy = 0;
              else if (sy >= SIM_HEIGHT) sy = SIM_HEIGHT - 1;

              const sp = (sy * SIM_WIDTH + sx) * 4;
              const highlight = dx * 2;

              let r = srcData[sp] + highlight;
              let g = srcData[sp + 1] + highlight;
              let b = srcData[sp + 2] + highlight;

              if (r < 0) r = 0;
              else if (r > 255) r = 255;
              if (g < 0) g = 0;
              else if (g > 255) g = 255;
              if (b < 0) b = 0;
              else if (b > 255) b = 255;

              outData[p] = r;
              outData[p + 1] = g;
              outData[p + 2] = b;
              outData[p + 3] = 255;
            }
          }
        }

        ctx.putImageData(outImageData, 0, 0);

        if (isReleased) {
          const fadeElapsed = now - releaseStartTime;
          const fadeAlpha = Math.max(0, 1 - fadeElapsed / FADE_DURATION_MS);
          canvas.style.opacity = fadeAlpha.toFixed(3);

          if (fadeAlpha <= 0 || maxEnergy < 2) {
            rafId = 0;
            onSettled();
            return;
          }
        } else if (maxEnergy < 2) {
          // Waves settled while pointer is still: pause RAF until next mouse movement
          rafId = 0;
          return;
        }

        rafId = window.requestAnimationFrame(renderStep);
      };

      const ensureLoopRunning = () => {
        if (!rafId && !isDisposed) {
          rafId = window.requestAnimationFrame(renderStep);
        }
      };

      disturbFnRef.current = (normX: number, normY: number) => {
        if (isDisposed) return;
        isReleased = false;
        canvas.style.opacity = '1';

        const cx = Math.round(Math.max(0, Math.min(1, normX)) * (SIM_WIDTH - 1));
        const cy = Math.round(Math.max(0, Math.min(1, normY)) * (SIM_HEIGHT - 1));
        const now = performance.now();

        const moveDist = Math.abs(cx - lastDisturbX) + Math.abs(cy - lastDisturbY);
        if (moveDist < 3 && now - lastDisturbTime < 45) {
          ensureLoopRunning();
          return;
        }

        lastDisturbX = cx;
        lastDisturbY = cy;
        lastDisturbTime = now;
        dropRipple(cx, cy, DROP_RADIUS, DROP_STRENGTH);
        ensureLoopRunning();
      };

      releaseFnRef.current = () => {
        if (isDisposed || isReleased) return;
        isReleased = true;
        releaseStartTime = performance.now();
        ensureLoopRunning();
      };

      // Trigger initial gentle ripple on hover entry
      if (initialPoint) {
        disturbFnRef.current(initialPoint.x, initialPoint.y);
      }

      return () => {
        isDisposed = true;
        disturbFnRef.current = null;
        releaseFnRef.current = null;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };
    }, [imgRef, initialPoint, onSettled]);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    );
  },
);

WaterRippleOverlay.displayName = 'WaterRippleOverlay';
