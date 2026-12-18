/// <reference types="astro/client" />

declare module 'gsap' {
  export const gsap: any;
  export const ScrollTrigger: any;
  export const TextPlugin: any;
}

interface Window {
  gsap: any;
  ScrollTrigger: any;
}
