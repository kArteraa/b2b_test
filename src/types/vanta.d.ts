declare module "three" {
  const content: Record<string, unknown>;
  export = content;
}

declare module "vanta/dist/vanta.globe.min" {
  interface VantaGlobeOptions {
    el: HTMLElement;
    THREE: Record<string, unknown>;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    scale?: number;
    scaleMobile?: number;
    color?: number;
    color2?: number;
    backgroundColor?: number;
    size?: number;
  }

  interface VantaEffect {
    destroy: () => void;
    resize: () => void;
  }

  export default function GLOBE(options: VantaGlobeOptions): VantaEffect;
}
