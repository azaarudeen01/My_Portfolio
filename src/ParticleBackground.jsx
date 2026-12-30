import { useEffect } from "react";

const config = {
  particles: {
    number: {
      value: 58,
      density: { enable: true, value_area: 900 },
    },
    color: { value: ["#1a366d", "#4a00e0", "#b20e22"] },
    shape: {
      type: "circle",
      stroke: { width: 0, color: "#000000" },
    },
    opacity: {
      value: 0.34,
      random: true,
      anim: { enable: true, speed: 0.6, opacity_min: 0.12, sync: false },
    },
    size: {
      value: 3.5,
      random: true,
      anim: { enable: false, speed: 20, size_min: 1, sync: false },
    },
    line_linked: {
      enable: true,
      distance: 145,
      color: "#223b7a",
      opacity: 0.22,
      width: 1,
    },
    move: {
      enable: true,
      speed: 2.4,
      direction: "none",
      random: true,
      straight: false,
      out_mode: "out",
      attract: { enable: true, rotateX: 600, rotateY: 1200 },
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" },
      resize: true,
    },
    modes: {
      grab: { distance: 180, line_linked: { opacity: 0.45 } },
      bubble: { distance: 260, size: 6, duration: 2, opacity: 0.6, speed: 3 },
      repulse: { distance: 140 },
      push: { particles_nb: 3 },
      remove: { particles_nb: 2 },
    },
  },
  retina_detect: true,
};

export default function ParticleBackground() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (typeof window.particlesJS !== "function") {
      return;
    }

    const activeConfig = prefersReduced
      ? {
          ...config,
          particles: {
            ...config.particles,
            move: { ...config.particles.move, enable: false },
          },
          interactivity: {
            ...config.interactivity,
            events: {
              ...config.interactivity.events,
              onhover: { enable: false, mode: "grab" },
              onclick: { enable: false, mode: "push" },
            },
          },
        }
      : config;

    window.particlesJS("particles-js", activeConfig);

    return () => {
      window.pJSDom?.forEach(({ pJS }) => pJS.fn.vendors.destroypJS());
      window.pJSDom = [];
    };
  }, []);

  return <div id="particles-js" aria-hidden="true" />;
}
