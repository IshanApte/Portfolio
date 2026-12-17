import React from 'react';

import { styles } from '../styles';

// Always exactly one screen tall (taller only if the text can't fit). On phones the
// photo fills whatever the text leaves; from tablets up, type and photo scale with the screen.
// Split into letters for the entrance; screen readers get the plain name instead.
const NAME = ['Ishan', 'Apte'];

const LandingPage = () => {
  let n = 0;
  return (
  <div
    className={`${styles.paddingX} max-w-[90rem] min-h-[100svh] mx-auto pt-24 pb-6 grid gap-8
                grid-rows-[auto_minmax(15rem,1fr)]
                md:pb-12 md:gap-12 md:grid-rows-1 md:grid-cols-[minmax(0,1fr)_auto] md:items-center`}
  >
    <div className="hero-text">
      <h1 className="text-text-primary font-bold leading-none tracking-[-0.03em] text-[clamp(44px,min(7vw,13svh),7rem)]">
        <span className="sr-only">Ishan Apte, Software Engineer</span>
        <span aria-hidden="true">
          {NAME.map((word, w) => (
            <React.Fragment key={word}>
              {w > 0 && ' '}
              <span className="hero-word">
                {[...word].map((ch) => (
                  <span key={n} className="hero-l" style={{ '--i': n++ }}>{ch}</span>
                ))}
              </span>
            </React.Fragment>
          ))}
        </span>
      </h1>
      <p className="mt-5 max-w-[26em] text-text-primary text-[clamp(18px,min(1.8vw,3svh),1.75rem)] leading-normal [text-wrap:balance]">
        Full-stack software engineer{' '}
        <a
          href="https://www.copart.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1254FF] whitespace-nowrap underline-offset-4 hover:underline
                     rounded focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          @ Copart
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        , shipping <span className="whitespace-nowrap">end-to-end</span> systems in React and Java.
      </p>
      <p className="mt-2 text-text-secondary">Dallas, TX</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className="btn btn-main">
          View my work
        </a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn">
          Resume
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>

    <div className="hero-photo relative overflow-hidden rounded-[22px] md:aspect-[4/5] md:w-[min(42vw,calc((100svh-12rem)*0.8),36rem)]">
      <img
        src="/hero.webp"
        alt="Ishan Apte smiling on a hillside road at sunset"
        width="1260"
        height="1574"
        fetchpriority="high"
        className="absolute inset-0 w-full h-full object-cover object-[50%_20%] rounded-[22px]"
      />
    </div>
  </div>
  );
};

export default LandingPage;
