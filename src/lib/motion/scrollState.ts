export type SceneSection =
  | 'hero'
  | 'services'
  | 'showreel'
  | 'work'
  | 'process'
  | 'why'
  | 'packages'
  | 'contact';

/**
 * Shared mutable ref state updated by GSAP ScrollTrigger & pointer listeners.
 * Read directly inside R3F useFrame to avoid React re-renders at 60-120fps.
 */
export const novaScrollState = {
  progress: 0, // 0..1 across entire page
  section: 'hero' as SceneSection,
  activeServiceIndex: 0, // 0..3
  mouseX: 0, // -1..1
  mouseY: 0, // -1..1
  webglReady: false,
};
