import {
  javascript,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  threejs,
} from "../assets";


import pythonLogo from '../assets/tech/pythonlogo.png';
import cppLogo from '../assets/tech/cpplogo.png';
import reactLogo from '../assets/tech/reactjs.png';
import aimlLogo from '../assets/tech/aiml.png';
import sqlLogo from '../assets/tech/sql.png';

import planningImage from '../assets/planning.png';
// import plantImage from '../assets/plant.png';
import bloomingtonBuzzImage from '../assets/Bloomington_buzz_app_img.webp';
import superAgentImage from '../assets/gmailagent.png';



export const navLinks = [
  {
    id: "about",
    title: "About",
    href: "top",
  },
  {
    id: "projects",
    title: "Selected Works",
    href: "projects",
  },
  {
    id: "contact",
    title: "Contact",
    href: "contact",
  },
  // {
  //   id: "blog",
  //   title: "Blog",
  //   href: "/blog",
  //   color: "text-[#2962FF]",
  // },
];

const services = [
  {
    title: "Python Programmer",
    icon: pythonLogo,
  },
  {
    title: "C++ Programmer",
    icon: cppLogo,
  },
  {
    title: "Web Developer",
    icon: reactLogo,
  },
  {
    title: "AI/ML Engineer",
    icon: aimlLogo,
  },
];

const technologies = [
  {
    name: "Python",
    icon: pythonLogo,
  },
  {
    name: "C++ Programmer",
    icon: cppLogo,
  },
  {
    name: "SQL",
    icon: sqlLogo,
  },

  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
  
];

const experiences = [
  {
    title: "Software Engineer",
    company_name: "Copart",
    date: "April 2026 - Ongoing",
    type: "work",
    summary:
      "Full-stack engineer on the internal CRM that tracks vehicle title transfers, replacing manual paperwork for operations staff.",
    points: [
      "Built work queues and workflow-history views (React, TypeScript, TanStack Query) on an extended Solr index, so staff can prioritise thousands of open vehicles.",
      "Designed a ticketing framework (Postgres, scheduled Spring jobs, Redis-cached DMV rules) that escalates and closes overdue tasks automatically, with a full audit history.",
      "Built the Title From State workflow: a task state machine, REST APIs and Kafka events that trigger correction and resubmission when a title is rejected.",
      "Own a production domain: fix data and API issues flagged in Datadog, debug vendor integrations, and ship state-specific rule changes as title laws change.",
      "Wrote prompt and instruction files that guide the team's AI assistants through the codebase and reviews.",
    ],
    tags: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL", "Kafka", "Solr", "Redis", "Datadog"],
  },
  {
    title: "Software Developer",
    company_name: "Indiana University Bloomington",
    date: "June 2025 - March 2026",
    type: "work",
    points: [
      "Built a full-stack campus event discovery app (React, Node/Express, PostgreSQL) helping 40,000+ students find nearby events by location and interest, with a map-and-details UI and location-aware recommendations.",
      "Designed and scaled RESTful APIs and data models; optimized SQL queries and indexes and added Redis caching plus request de-duplication to cut API calls by 60%.",
      "Partnered with a designer across 20+ student studies and A/B tests to refine navigation and card layouts, reducing decision fatigue and boosting engagement.",
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Redis", "REST APIs"],
  },
  {
    title: "M.S. Computer Science",
    company_name: "Indiana University Bloomington",
    date: "August 2023 - May 2025",
    type: "education",
    summary: "Luddy School of Informatics, Computing, and Engineering. GPA 3.6 / 4.0.",
    points: [
      "Relevant coursework: Applied Algorithms, Software Engineering, Advanced Database Concepts, Data Mining, Computer Networks, Big Data Applications, Knowledge-Based AI.",
    ],
    tags: ["Distributed Systems", "Machine Learning", "Databases"],
  },
  {
    title: "Machine Learning Engineer",
    company_name: "Pune Institute of Computer Technology",
    date: "Jan 2023 - Aug 2023",
    type: "work",
    points: [
      "Trained a CNN for weather-condition classification, reaching 88% accuracy across 5,000+ images and improving project outcomes by ~30%.",
      "Optimized model performance with research teams through hyperparameter tuning and cross-validation, improving reliability by 15%.",
      "Coordinated across teams to share findings and keep the project moving.",
    ],
    tags: ["Python", "TensorFlow", "PyTorch", "CNNs"],
  },
  {
    title: "Web Developer Intern",
    company_name: "FinQuest India",
    date: "Jan 2022 - Sep 2022",
    type: "work",
    points: [
      "Built a responsive React.js UI for a news platform publishing 50+ articles/day with an accessible grid layout.",
      "Integrated REST APIs with pagination, client-side caching, and robust error handling, cutting redundant requests and improving render time.",
      "Boosted performance via lazy-loaded images, asset compression, and browser caching; added Jest / React Testing Library tests and CI/CD checks.",
    ],
    tags: ["React", "REST APIs", "Jest", "CI/CD"],
  },
  {
    title: "B.E. Computer Engineering",
    company_name: "Pune Institute of Computer Technology",
    date: "August 2019 - May 2023",
    type: "education",
    summary: "CGPA 8.88 / 10 — First Class with Distinction. Honours (minor) in Cyber Security, 20 credits.",
    points: [
      "Relevant coursework: Data Structures & Algorithms, Software Engineering, DBMS, Operating Systems, Computer Networks, Distributed Systems, Machine Learning, Cloud Computing.",
    ],
    tags: ["Cyber Security (Honours)", "Data Structures", "DBMS", "Distributed Systems"],
  },
];

const testimonials = [
  {
    testimonial:
      "XXXXXXXXXX",
    name: "XXXXXXXXXX",
    designation: "XXXXXXXXXX",
    company: "XXXXXXXXXX",
    image: "XXXXXXXXXX",
  },
  {
    testimonial:
      "XXXXXXXXXX",
    name: "XXXXXXXXXX",
    designation: "XXXXXXXXXX",
    company: "XXXXXXXXXX",
    image: "XXXXXXXXXX",
  },
  {
    testimonial:
      "XXXXXXXXXX",
    name: "XXXXXXXXXX",
    designation: "XXXXXXXXXX",
    company: "XXXXXXXXXX",
    image: "XXXXXXXXXX",
  },
];

// ... (other imports like sportsImage, planningImage should be kept)
// Make sure to import images for BloomingtonBuzz and Super Agent Project here
// e.g., import bloomingtonBuzzImage from '../assets/bloomingtonbuzz.jpg';
// import superAgentImage from '../assets/superagent.png';

// ... (navLinks, services, technologies, experiences, testimonials arrays)

// Display order: the first project is the large card, the next two are medium,
// the rest are small. `tagline` says what the project does, on its card and in
// the project view. `story` is the thinking behind it, shown in the project view;
// leave `happened` out until there is something real to say. The first link is the
// main call to action.
const projects = [
  {
    name: "Nerdling",
    tagline: "Get instant definitions, explanations and analogies without leaving the page.",
    story: {
      problem: "Looking up a word means a new tab, and you lose your place.",
      decision: "The answer opens on the page you’re reading, and you pick how it’s explained.",
      happened: "Published on the Chrome Web Store.",
    },
    tags: ["Chrome Extension", "Cloudflare Workers", "LLM"],
    image: "/projects/nerdling.webp",
    clip: "/projects/nerdling.mp4",
    color: "#CDBB7C",
    links: [
      {
        label: "Add to Chrome",
        href: "https://chromewebstore.google.com/detail/nerdling-in-page-definiti/akkknmodhphepelgkikghbhphgaokdop",
      },
    ],
  },
  {
    name: "Fall Into Flow",
    tagline: "A more customizable sleep timer for the music you focus to.",
    story: {
      problem: "Music helps you start, then gets in the way. Timers cut it off abruptly.",
      decision: "One control. You draw how the music fades instead of picking a cut-off time.",
    },
    tags: ["iOS", "SwiftUI", "AVAudioEngine"],
    image: "/projects/flow.webp",
    clip: "/projects/flow.mp4",
    phone: true,
    color: "#2860E0",
    lightText: true,
    links: [],
  },
  {
    name: "Brainstorm AI",
    tagline: "Puts your idea in front of four AI advisors who challenge it instead of just agreeing.",
    story: {
      problem: "AI tends to agree with whatever you say.",
      decision: "Four advisors, including a Devil’s Advocate, with one to three replying each turn.",
      happened: "Live, and open for anyone to try.",
    },
    tags: ["Node.js", "LangChain.js", "REST"],
    image: "/projects/brainstorm.webp",
    clip: "/projects/brainstorm.mp4",
    color: "#BFE3CC",
    links: [
      { label: "Try it live", href: "https://brainstorm-ai-seven.vercel.app/" },
      { label: "View code", href: "https://github.com/IshanApte/BrainstormAI" },
    ],
  },
  {
    name: "ReMind",
    tagline: "Turns dense textbooks into a chat that stays on topic.",
    story: {
      problem: "You can’t tell whether an AI answer came from the book.",
      decision: "Sources and confidence scores sit right beside the answer.",
      happened: "Live, and open for anyone to try.",
    },
    tags: ["RAG", "Next.js", "LangChain"],
    image: "/projects/remind.webp",
    clip: "/projects/remind.mp4",
    color: "#F08A3C",
    links: [
      { label: "Try it live", href: "https://remind-iota.vercel.app/" },
      { label: "View code", href: "https://github.com/IshanApte/ReMind" },
    ],
  },
  {
    name: "BloomingtonBuzz",
    tagline: "Finds campus events near you and shows them on a map in real time.",
    story: {
      problem: "It’s hard to see what’s happening near you on campus.",
      decision: "It opens on a map and recommends events by location.",
      happened: "Tested with more than 20 peers.",
    },
    tags: ["SwiftUI", "MapKit", "CoreLocation"],
    image: bloomingtonBuzzImage,
    phone: true,
    color: "#A3243B",
    lightText: true,
    links: [{ label: "View code", href: "https://github.com/IshanApte/BloomingtonBuzz" }],
  },
];

export { services, technologies, experiences, testimonials, projects };
