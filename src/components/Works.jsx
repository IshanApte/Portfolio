import React, { useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";

import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import ProjectScene, { prefersReducedMotion } from "./ProjectScene";
import ProjectView, { Arrow } from "./ProjectView";
import "./Works.css";

// The first project leads, the next two are medium, the rest are small.
const sizeOf = (index) => (index === 0 ? "lead" : index < 3 ? "medium" : "small");

const ProjectCard = ({ project, size, onOpen, cardRef, sceneRef }) => (
  <article ref={cardRef} className={`pj-card pj-${size}`}>
    <ProjectScene ref={sceneRef} project={project} />
    <div className="pj-card-text">
      <h3>
        <button type="button" className="pj-cover" onClick={onOpen}>
          {project.name}
        </button>
      </h3>
      <p className="pj-muted">{project.tagline}</p>
      {project.proof && <p className="pj-proof">{project.proof}</p>}
    </div>
  </article>
);

const Works = () => {
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const scenesRef = useRef([]);
  const riseObserverRef = useRef(null);
  const leavingRef = useRef(false);
  const [openIndex, setOpenIndex] = useState(null);
  const [closing, setClosing] = useState(false);
  const isOpen = openIndex !== null;

  // Each piece rises a little, once, as it first scrolls into view.
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, order) => {
          observer.unobserve(target);
          target.animate(
            [
              { opacity: 0, transform: "translateY(16px)" },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 500,
              delay: order * 60,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "backwards",
            }
          );
        });
    });
    riseObserverRef.current = observer;
    [headingRef.current, ...cardsRef.current].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // An open project gets its own history entry, so the browser's Back button (and
  // the swipe on phones) returns to the projects instead of leaving the site.
  useEffect(() => {
    if (!isOpen) return;
    const handlePopState = () => {
      leavingRef.current = true;
      setClosing(true);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [isOpen]);

  const open = (index) => {
    window.history.pushState({ ...window.history.state, project: true }, "");
    leavingRef.current = false;
    setOpenIndex(index);
  };
  // history.back() is async, so a quick second press must not go back twice.
  const back = () => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    window.history.back();
  };
  const handleClosed = () => {
    const card = cardsRef.current[openIndex];
    // The page is inert until the view unmounts, so do that before handing focus back.
    flushSync(() => {
      setOpenIndex(null);
      setClosing(false);
    });
    card.querySelector("button").focus({ preventScroll: true });
  };

  // `settle` skips a card's rise so a closing project lands on a finished card.
  const getCard = (index, settle = false) => {
    if (settle) {
      const card = cardsRef.current[index];
      riseObserverRef.current?.unobserve(card);
      card.getAnimations().forEach((animation) => animation.finish());
    }
    return scenesRef.current[index];
  };

  return (
    <>
      <h2 ref={headingRef} className="section-heading">
        Things I’ve Built
      </h2>

      <div className="pj-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            size={sizeOf(index)}
            onOpen={() => open(index)}
            cardRef={(el) => (cardsRef.current[index] = el)}
            sceneRef={(el) => (scenesRef.current[index] = el)}
          />
        ))}
      </div>

      {isOpen &&
        createPortal(
          <ProjectView
            projects={projects}
            index={openIndex}
            closing={closing}
            getCard={getCard}
            onIndex={setOpenIndex}
            onBack={back}
            onClosed={handleClosed}
          />,
          document.body
        )}

      <a
        href="https://github.com/IshanApte"
        target="_blank"
        rel="noopener noreferrer"
        className="pj-link pj-forward mt-8"
      >
        More on GitHub
        <span className="sr-only"> (opens in a new tab)</span>
        <Arrow />
      </a>
    </>
  );
};

export default SectionWrapper(Works);
