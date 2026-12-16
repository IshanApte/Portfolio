import React, { forwardRef, useEffect, useRef } from "react";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A product shot on the project's own colour. Clips are silent loops that only
// download and play while on screen.
const ProjectScene = forwardRef(({ project, className = "" }, ref) => {
  const { name, image, clip, phone, color } = project;
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [clip]);

  return (
    <div
      ref={ref}
      className={`pj-scene ${phone ? "pj-phone" : ""} ${className}`}
      style={{ backgroundColor: color }}
    >
      {clip ? (
        <video
          ref={videoRef}
          src={clip}
          poster={image}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${name} demo clip`}
        />
      ) : (
        <img src={image} alt={`${name} app screen`} loading="lazy" decoding="async" />
      )}
    </div>
  );
});

ProjectScene.displayName = "ProjectScene";

export default ProjectScene;
