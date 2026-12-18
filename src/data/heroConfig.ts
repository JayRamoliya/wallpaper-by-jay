export interface HeroConfig {
  /** Path to the featured hero deity image (e.g. "/wallpapers/hanuman-001.jpg" or "/src/assets/images/...") */
  image: string;
  /** Accessible description of the featured deity artwork */
  alt: string;
  /** Sacred mantra repeated along the rotating golden halo ring */
  ringMantra: string;
  /** Closing devotional invocation displayed below the hero sanctum */
  invocation: string;
}

/**
 * Configure the featured deity artwork shown on the opening hero screen.
 * To change the featured hero image manually, update `image` and `alt` below.
 */
export const heroConfig: HeroConfig = {
  image: '/src/assets/images/lord_hanuman_portrait_1797560397639.jpg',
  alt: 'Lord Hanuman in peaceful, divine meditation with a glowing sindoor tilak and antique gold mukut',
  ringMantra: 'श्री राम',
  invocation: '॥ जय श्री राम ॥',
};
