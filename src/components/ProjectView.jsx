import React, { useEffect, useLayoutEffect, useRef } from "react";

import ProjectScene, { prefersReducedMotion } from "./ProjectScene";

const premiumEase = "cubic-bezier(0.16, 1, 0.3, 1)";

const animate = (el, keyframes, duration, options = {}) =>
  el.animate(keyframes, {
    easing: premiumEase,
    fill: "backwards",
    ...options,
    duration: prefersReducedMotion() ? 1 : duration,
    delay: prefersReducedMotion() ? 0 : options.delay || 0,
  });

// "Grow": a copy of the scene flies from one spot on screen to another while
// the real ones stay hidden. Returns a function that ends the flight early.
const fly = (scene, from, to, duration, hidden, onDone) => {
  const ghost = scene.cloneNode(true);
  Object.assign(ghost.style, {
    position: "fixed",
    zIndex: 70,
    left: `${to.left}px`,
    top: `${to.top}px`,
    width: `${to.width}px`,
    height: `${to.height}px`,
    aspectRatio: "auto",
    transformOrigin: "0 0",
    pointerEvents: "none",
    visibility: "visible",
  });
  ghost.setAttribute("aria-hidden", "true");
  document.body.append(ghost);
  hidden.forEach((el) => (el.style.visibility = "hidden"));

  const video = ghost.querySelector("video");
  if (video && !prefersReducedMotion()) {
    video.muted = true;
    video.play().catch(() => {});
  }

  let ended = false;
  const end = () => {
    if (ended) return;
    ended = true;
    ghost.remove();
    hidden.forEach((el) => (el.style.visibility = ""));
  };

  const move = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
  animate(ghost, [{ transform: move }, { transform: "none" }], duration, {
    fill: "both",
  }).onfinish = () => {
    if (ended) return;
    end();
    onDone?.();
  };
  return end;
};

const Arrow = ({ back }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? "M16 10H4M9 5l-5 5 5 5" : "M4 10h12M11 5l5 5-5 5"} />
  </svg>
);

const ProjectView = ({ projects, index, closing, getCard, onIndex, onBack, onClosed }) => {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const wordsRef = useRef(null);
  const upNextRef = useRef(null);
  const upNextSceneRef = useRef(null);
  const endFlightRef = useRef(null);
  // Where the current project grows from: its card when opening, the "Next up"
  // preview when moving on, or null when that preview is off screen.
  const originRef = useRef(undefined);

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const { story } = project;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const hero = heroRef.current;
    const opening = originRef.current === undefined || originRef.current.opening;
    if (opening) {
      originRef.current ??= { opening, rect: getCard(index).getBoundingClientRect() };
      animate(root, [{ opacity: 0 }, { opacity: 1 }], 450, { easing: "ease" });
    }

    root.scrollTo({ top: 0, behavior: "instant" });
    root.focus({ preventScroll: true });

    const { rect } = originRef.current;
    if (rect) {
      endFlightRef.current = fly(hero, rect, hero.getBoundingClientRect(), 750, [hero]);
    } else {
      animate(
        hero,
        [
          { clipPath: "inset(30% 30% 30% 30% round 24px)", opacity: 0 },
          { opacity: 1, offset: 0.25 },
          { clipPath: "inset(0% 0% 0% 0% round 18px)", opacity: 1 },
        ],
        750
      );
    }
    const rise = [
      { opacity: 0, transform: "translateY(30px)" },
      { opacity: 1, transform: "none" },
    ];
    animate(wordsRef.current, rise, 700, { delay: 200 });
    animate(upNextRef.current, [{ opacity: 0 }, { opacity: 1 }], 500, { delay: 300 });

    return () => endFlightRef.current?.();
  }, [index]);

  // Shrink back into the card this project belongs to.
  useLayoutEffect(() => {
    if (!closing) return;
    endFlightRef.current?.();

    const hero = heroRef.current;
    const card = getCard(index, true);
    card.scrollIntoView({ block: "center", behavior: "instant" });
    const fade = animate(rootRef.current, [{ opacity: 1 }, { opacity: 0 }], 380, {
      easing: "ease",
      fill: "both",
    });
    const end = fly(
      hero,
      hero.getBoundingClientRect(),
      card.getBoundingClientRect(),
      600,
      [hero, card],
      onClosed
    );
    return () => {
      end();
      fade.cancel();
    };
  }, [closing]);

  const goTo = (target) => {
    if (closing) return;
    const preview = upNextSceneRef.current.getBoundingClientRect();
    const fromPreview = projects[target] === next && preview.top < window.innerHeight;
    originRef.current = { opening: false, rect: fromPreview ? preview : null };
    onIndex(target);
  };
  const goNext = () => goTo((index + 1) % projects.length);
  const goPrevious = () => goTo((index - 1 + projects.length) % projects.length);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onBack();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrevious();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  });

  // Freeze the page underneath.
  useLayoutEffect(() => {
    const page = document.getElementById("root");
    page.inert = true;
    document.documentElement.style.overflow = "hidden";
    return () => {
      page.inert = false;
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="pj-view"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pj-view-title"
      tabIndex={-1}
    >
      <div className="pj-page">
        <div className="pj-crumb">
          <div>
            <button type="button" className="pj-link pj-back" onClick={onBack}>
              <Arrow back /> All projects
            </button>
            <button type="button" className="pj-link pj-forward" onClick={goNext}>
              <span className="pj-muted">Next:</span> {next.name} <Arrow />
            </button>
          </div>
        </div>

        <ProjectScene key={project.name} ref={heroRef} project={project} className="pj-hero" />

        <div ref={wordsRef} className="pj-words">
          <h2 id="pj-view-title">{project.name}</h2>
          <p className="pj-muted">{project.tagline}</p>
          <div className={`pj-facts ${story.happened ? "" : "pj-facts-two"}`}>
            <div>
              <h3>The problem</h3>
              <p>{story.problem}</p>
            </div>
            <div>
              <h3>What I decided</h3>
              <p>{story.decision}</p>
            </div>
            {story.happened && (
              <div>
                <h3>What happened</h3>
                <p>{story.happened}</p>
              </div>
            )}
          </div>
          <p className="pj-built">Built with {project.tags.join(", ")}</p>
          {project.links.length > 0 && (
            <div className="pj-ctas">
              {project.links.map((link, order) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={order === 0 ? "pj-cta pj-cta-main" : "pj-cta"}
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        ref={upNextRef}
        className="pj-upnext"
        style={{ backgroundColor: next.color, color: next.lightText ? "#fff" : "#0F172A" }}
      >
        <div>
          <div className="pj-upnext-text">
            <p className="pj-upnext-label">
              Next up <Arrow />
            </p>
            <h2>
              <button type="button" className="pj-cover" onClick={goNext}>
                {next.name}
              </button>
            </h2>
            <p>{next.tagline}</p>
          </div>
          <div className="pj-upnext-clip">
            <ProjectScene key={next.name} ref={upNextSceneRef} project={next} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectView;
