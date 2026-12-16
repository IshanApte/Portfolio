export const knowledgeBase = [
    // === GREETINGS & INTRODUCTIONS ===
    {
      keywords: ["hello", "hi", "hey", "greet", "who are you"],
      answer: "Hello! I'm Ishan's digital assistant. I can tell you about his AI projects, full-stack development work, and technical experience. Ask me about his skills, projects, or how to get in touch!",
      suggestions: ["Tell me about his AI projects", "What are his technical skills?", "How can I contact him?"]
    },
  
    // === CURRENT ROLE & WORK EXPERIENCE ===
    {
      keywords: ["copart", "current role", "current job", "currently", "experience", "work", "employer", "title transfer", "spring boot", "kafka", "solr", "datadog"],
      answer: `💼 **Software Engineer at Copart** (Apr 2026 – Present):
  
  Full-stack engineer on the internal CRM that tracks vehicle title transfers, replacing manual paperwork for operations staff.
  
  • **Work queues & workflow history** (React, TypeScript, TanStack Query, Solr) so staff can prioritise thousands of open vehicles
  • **Ticketing framework** (Postgres, Spring, Redis) that escalates and closes overdue tasks automatically
  • **Title From State workflow**: task state machine, REST APIs and Kafka events that handle rejected titles
  • **Production ownership**: Datadog issues, vendor integrations, and state-specific rule changes
  • **AI tooling**: prompt and instruction files that guide the team's AI assistants
  
  **Tech Stack**: Java, Spring Boot, React, TypeScript, PostgreSQL, Kafka, Solr, Redis, Datadog
  
  **Previously**: Software Developer at Indiana University Bloomington (Jun 2025 – Mar 2026)
  
  💼 [Connect on LinkedIn](https://www.linkedin.com/in/ishan-apte-1489a9213/)`,
      suggestions: ["What are his technical skills?", "Tell me about his AI projects", "How can I contact him?"]
    },
  
    // === AI & MACHINE LEARNING PROJECTS ===
    {
      keywords: ["brainstormai", "ai projects", "artificial intelligence", "langchain", "langgraph", "anti-pandering"],
      answer: `🤖 **BrainstormAI** is Ishan's flagship AI project (Mar 2025 – Jun 2025):
  
  • **Anti-pandering AI system** using LangGraph stateful agents
  • **Cyclical workflows** that simulate authentic brainstorming conversations  
  • **Technologies**: Node.js, LangChain.js, LangGraph, RESTful APIs
  • **Innovation**: Reduces generic AI responses through stateful architecture
  
  🔗 [View on GitHub](https://github.com/IshanApte/BrainstormAI) | 📧 ishan.apte01@gmail.com`,
      suggestions: ["Tell me about Super Agent", "What other AI work has he done?", "Show me his full-stack projects"]
    },
  
    {
      keywords: ["super agent", "nlp", "gpt", "intent detection", "85% accuracy", "natural language"],
      answer: `🎯 **Super Agent Project** (Mar 2024 – Jun 2024):
  
  • **85% accuracy** in intent detection across 7 categories using GPT-3.5
  • **Cross-service integration** with Node.js and OpenAI API
  • **RAG implementation** for email event extraction
  • **Microservice architecture** with API-first design
  
  **Tech Stack**: Python, Node.js, NLP, GPT-3.5, RESTful APIs, OAuth2
  
  🔗 [View Implementation](https://github.com/IshanApte/SuperAgent) | 💼 [Connect on LinkedIn](https://www.linkedin.com/in/ishan-apte-1489a9213/)`,
      suggestions: ["Tell me about his weather classification work", "Show me his web development projects"]
    },
  
    {
      keywords: ["weather", "cnn", "computer vision", "88% accuracy", "machine learning paper", "research"],
      answer: `🧠 **Weather Classification Research** (Jan 2023 - Aug 2023):
  
  • **Convolutional Neural Network** achieving **88% accuracy**
  • **5,000+ weather images** processed for training
  • **Published ML paper** on Sentiment Analysis  
  • **30% improvement** in project outcomes at PICT
  
  This research experience showcases his computer vision and deep learning expertise.
  
  🎓 [Learn about his education](#education)`,
      suggestions: ["What about his full-stack projects?", "Tell me about his technical skills"]
    },
  
    // === FULL-STACK & WEB DEVELOPMENT ===
    {
      keywords: ["nerdling", "chrome extension", "definition", "in-page", "floating ui", "cloudflare workers", "llm"],
      answer: `📖 **Nerdling** - In-Page Definition Assistant:
  
  • **Chrome extension** that drops instant explanations right where you're reading
  • **Four explanation modes**: Simple (LIKE I'M 5), Technical (DEFINE), Analogy, and Example
  • **Context-aware understanding** without leaving the page
  • **Built with**: Chrome Extension APIs, Cloudflare Workers, Floating UI, LLM integration
  
  **Innovation**: Never lose your place switching tabs - get definitions and explanations instantly in-page
  
  🚀 [Install from Chrome Web Store](https://chromewebstore.google.com/detail/nerdling-in-page-definiti/akkknmodhphepelgkikghbhphgaokdop)`,
      suggestions: ["Tell me about EventCraft", "What mobile apps has he built?", "Show me his AI work"]
    },
  
    {
      keywords: ["eventcraft", "case-based reasoning", "cbr", "automation", "imu catering"],
      answer: `📋 **EventCraft** (Mar 2024 – Jun 2024):
  
  • **Case-Based Reasoning system** for IMU Catering
  • **35% reduction** in planning time for 15+ monthly events
  • **Three knowledge bases** using pandas DataFrames
  • **Tkinter GUI** for intuitive event parameter input
  
  **Innovation**: Automates logistical planning through adaptation of historical data
  
  🔗 [View Source Code](https://github.com/IshanApte/EventCraft) | 📧 ishan.apte01@gmail.com`,
      suggestions: ["Tell me about BloomingtonBuzz", "What are his AI projects?"]
    },
  
    {
      keywords: ["bloomingtonbuzz", "ios", "swift", "mobile app", "swiftui", "mapkit"],
      answer: `📱 **BloomingtonBuzz** (Feb 2024 – May 2024):
  
  • **iOS event discovery app** for Indiana University
  • **5 key features** including interactive mapping (MapKit)
  • **Location-based recommendations** using CoreLocation
  • **20+ user testing sessions** with peer feedback
  • **Modern iOS practices**: MVVM, Swift Package Manager
  
  **What came next**: As a Software Developer at IU (Jun 2025 – Mar 2026), he built a full-stack campus event discovery app with React, Node/Express and PostgreSQL
  
  🔗 [View on GitHub](https://github.com/IshanApte/BloomingtonBuzz)`,
      suggestions: ["What other projects has he built?", "Tell me about his iOS work"]
    },
  
    // === SKILLS & TECHNICAL EXPERTISE ===
    {
      keywords: ["skills", "technical", "programming languages", "technologies", "expertise", "stack"],
      answer: `💻 **Technical Skills Overview**:
  
  **Languages**: Java, TypeScript, JavaScript, Python, C++, SQL
  **AI/ML**: TensorFlow, PyTorch, LangChain, LangGraph, NLP, GPT, RAG
  **Web**: React, Spring Boot, Node.js, Express.js, TanStack Query, RESTful APIs, OAuth
  **Mobile**: SwiftUI, CoreLocation, MapKit, MVVM
  **Databases & Search**: PostgreSQL, MongoDB, MySQL, Redis, Solr, Elasticsearch, DynamoDB
  **Tools**: Git, Docker, CI/CD, AWS EC2, Kafka, Spark, Datadog
  
  **Specializations**: 
  🤖 AI Engineering (85% NLP accuracy achieved)
  🌐 Full-stack Development (300+ requests/min handled)
  📱 Mobile Development (iOS with SwiftUI)
  
  🔗 [View All Projects](https://github.com/IshanApte)`,
      suggestions: ["Show me his AI projects", "What languages does he know best?", "Tell me about his projects"]
    },
  
    // === EDUCATION ===
    {
      keywords: ["education", "school", "degree", "university", "study", "indiana", "pune", "graduate", "graduation", "may 2025"],
      answer: `🎓 **Education**:
  
  **MS Computer Science** | Indiana University Bloomington (Aug 2023 - May 2025)
  • **Coursework**: AI, Machine Learning, Advanced Database Concepts
  • **Focus**: Knowledge-based AI, Software Engineering
  • **Graduated**: May 2025
  
  **Bachelor's Computer Engineering** | Pune Institute of Computer Technology (Aug 2019 - May 2023)
  • **Minors**: Cybersecurity
  • **Notable**: PICT Hackathon Runner-up, MERN Stack Talk to 50+ participants
  
  🎯 [View Academic Projects](https://github.com/IshanApte) | 📧 ishan.apte01@gmail.com`,
      suggestions: ["Tell me about his achievements", "What skills does he have?", "Is he available for work?"]
    },
  
    // === ACHIEVEMENTS & AWARDS ===
    {
      keywords: ["awards", "achievements", "hackathon", "published", "paper", "runner-up", "accomplishments", "competition"],
      answer: `🏆 **Awards & Achievements**:
  
  • **PICT Hackathon 2022 Runner-up**: Home Security Device using smartphones
  • **Published ML Paper**: Sentiment Analysis research
  • **MERN Stack Talk**: Led training for 50+ participants, 30 contributed to open-source
  • **Academic Excellence**: 88% accuracy in weather classification research
  • **Community Impact**: EventCraft reduced planning time by 35% for IMU Catering
  
  **At Indiana University**: Built a campus event discovery app helping 40,000+ students find nearby events`,
      suggestions: ["Tell me about his current projects", "How can I contact him?", "What are his technical skills?"]
    },
  
    // === CONTACT & SOCIAL ===
    {
      keywords: ["contact", "email", "linkedin", "github", "social", "get in touch", "connect", "reach"],
      answer: `📞 **Let's Connect!**
  
  **Professional Contact**:
  📧 **Email**: [ishan.apte01@gmail.com](mailto:ishan.apte01@gmail.com)
  💼 **LinkedIn**: [linkedin.com/in/ishan-apte-1489a9213](https://www.linkedin.com/in/ishan-apte-1489a9213/)
  💻 **GitHub**: [github.com/IshanApte](https://github.com/IshanApte)
  
  **Quick Actions**:
  🤝 ishan.apte01@gmail.com
  🚀 ishan.apte01@gmail.com
  📋 [View all projects](https://github.com/IshanApte)
  
  **Status**: Software Engineer at Copart (since April 2026)`,
      suggestions: ["Tell me about his projects", "What are his skills?", "Is he available for work?"]
    },
  
    // === AVAILABILITY & OPPORTUNITIES ===
    {
      keywords: ["available", "hiring", "job", "opportunity", "employment"],
      answer: `✅ **Availability & Opportunities**:
  
  **Status**: Currently a Software Engineer at Copart (since April 2026)
  **Opportunities**: The best way to ask about roles or collaborations is to contact Ishan directly
  
  **What he brings**:
  🤖 **AI Engineering**: 85% accuracy NLP systems, LangGraph expertise
  🌐 **Full-stack Development**: Java/Spring Boot, React, TypeScript, MERN stack
  📱 **Mobile Development**: iOS with SwiftUI, user-tested applications
  
  📧 ishan.apte01@gmail.com | 💼 [View LinkedIn](https://www.linkedin.com/in/ishan-apte-1489a9213/)`,
      suggestions: ["Tell me about his AI projects", "What are his technical skills?", "Show me his portfolio"]
    },
  
    // === MANCHESTER UNITED & PERSONALITY ===
    {
      keywords: ["manchester united", "man utd", "football", "soccer", "disappointed", "supporter", "hobbies"],
      answer: `⚽ **Beyond Code: The Manchester United Connection**
  
  Yes, Ishan is a devoted (and often disappointed!) Manchester United supporter. This passion for football actually connects to his technical work:
  
  • **Nerdling project** helps readers understand content without breaking their flow
  • **Community building**: Just like his MERN Stack talk reached 50+ developers
  • **Resilience**: Supporting United has taught him persistence (essential for debugging!)
  
  **Fun fact**: His sports enthusiasm led to building a full-stack social app that handles 300+ requests per minute!
  
  🔗 [See Nerdling Extension](https://chromewebstore.google.com/detail/nerdling-in-page-definiti/akkknmodhphepelgkikghbhphgaokdop) | ⚽ ishan.apte01@gmail.com`,
      suggestions: ["Tell me about Nerdling", "What other projects has he built?", "How can I contact him?"]
    },
  
    // === CATCH-ALL & THANKS ===
    {
      keywords: ["thanks", "thank you", "bye", "cool", "awesome", "great", "impressive", "help"],
      answer: `🙏 **You're welcome!** 
  
  Glad I could help you learn more about Ishan's work. Here are some quick actions:
  
  🚀 **Explore More**:
  • [View All Projects](https://github.com/IshanApte)
  • [Read Technical Blog](https://github.com/IshanApte)
  
  📞 **Get In Touch**:
  • ishan.apte01@gmail.com
  • [Connect on LinkedIn](https://www.linkedin.com/in/ishan-apte-1489a9213/)
  • [Check out GitHub](https://github.com/IshanApte)
  
  Feel free to ask me anything else about his AI projects or technical skills!`,
      suggestions: ["Tell me about BrainstormAI", "What are his latest projects?", "Is he available for work?"]
    }
  ];
  
  
  