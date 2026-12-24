import type { Course, CourseCategory } from "./types";

/* ==========================================================================
   TECHNICAL ACADEMICS — course catalogue.
   These are E-School's technical training areas. Batches, durations, fees
   and seat availability are confirmed by the institute at enquiry — no
   fees or fixed durations are published here by design.
   ========================================================================== */

export const courseCategories: { id: string; name: CourseCategory; blurb: string }[] = [
  {
    id: "programming-languages",
    name: "Programming Languages",
    blurb:
      "Core language training that builds disciplined, employable programmers — from first syntax to professional code.",
  },
  {
    id: "web-development",
    name: "Web Development",
    blurb:
      "Full-stack web engineering: server-side frameworks, modern JavaScript stacks and production-ready web applications.",
  },
  {
    id: "mobile-development",
    name: "Mobile Development",
    blurb:
      "Native and cross-platform mobile application development for Android, iOS and shared codebases.",
  },
  {
    id: "cloud-devops",
    name: "Cloud & DevOps",
    blurb:
      "Cloud platforms, deployment pipelines and the operational skills that make software shippable.",
  },
  {
    id: "computer-science-core",
    name: "Computer Science Core",
    blurb:
      "The fundamentals that interviews and long careers are built on — data structures, databases and machine learning.",
  },
];

export const courses: Course[] = [
  {
    slug: "java",
    title: "Java",
    category: "Programming Languages",
    tagline: "Object-oriented programming for enterprise-grade software.",
    level: "Beginner to Advanced",
    status: "listed",
    summary:
      "A complete Java pathway — from language fundamentals and object-oriented design to collections, JDBC and real application building.",
    overview: [
      "Java remains one of the most widely used languages in enterprise software, Android development and backend systems. This course takes students from first principles — syntax, control flow, object-oriented thinking — through to collections, exception handling, file handling and database connectivity.",
      "Classes combine concept sessions with continuous hands-on coding. Students write, break, debug and rebuild real programs, because readable, well-structured Java is learned by writing it — not by watching slides.",
    ],
    indicativeModules: [
      {
        module: "Language Foundations",
        topics: ["Syntax, data types and operators", "Control flow and methods", "Arrays and strings"],
      },
      {
        module: "Object-Oriented Programming",
        topics: ["Classes, objects and constructors", "Inheritance, polymorphism, abstraction", "Interfaces and encapsulation"],
      },
      {
        module: "Core Libraries & Data Handling",
        topics: ["Collections framework", "Exception handling", "File I/O and JDBC"],
      },
      {
        module: "Applied Project Work",
        topics: ["Console and desktop applications", "Code reviews and refactoring", "Mini project with viva"],
      },
    ],
    technologies: ["Java", "JDBC", "MySQL", "OOP design patterns"],
    outcomes: [
      "Write clean, object-oriented Java from scratch",
      "Use collections, exceptions and I/O confidently",
      "Connect Java applications to relational databases",
      "Read and refactor existing production-style code",
      "Present a completed mini project",
    ],
    suitedTo: "Students and working professionals building a programming foundation for software roles.",
  },
  {
    slug: "python",
    title: "Python",
    category: "Programming Languages",
    tagline: "The most versatile language in modern software and data work.",
    level: "Beginner to Advanced",
    status: "listed",
    summary:
      "Python from first script to applied programs — with a clear path towards data work, automation, web backends and AI.",
    overview: [
      "Python powers web backends, data analysis, automation, scripting and nearly every AI workflow today. This course builds genuine Python fluency: syntax, data structures, functions and modules before moving into file handling, APIs and practical libraries.",
      "Every concept is exercised through small, realistic programs — automation scripts, data processing tasks and structured projects — so students finish able to solve problems with Python rather than merely recall syntax.",
    ],
    indicativeModules: [
      {
        module: "Python Fundamentals",
        topics: ["Variables, types and operators", "Control flow and loops", "Functions and modules"],
      },
      {
        module: "Data Structures in Python",
        topics: ["Lists, tuples, sets, dictionaries", "Comprehensions", "Iterators and generators"],
      },
      {
        module: "Working with Data & Files",
        topics: ["File and CSV handling", "JSON and REST APIs", "Error handling"],
      },
      {
        module: "Applied Python",
        topics: ["Automation scripting", "Data processing with libraries", "Structured mini project"],
      },
    ],
    technologies: ["Python 3", "pip ecosystem", "Requests", "JSON/CSV tooling"],
    outcomes: [
      "Write idiomatic, readable Python programs",
      "Automate repetitive computer tasks with scripts",
      "Consume web APIs and process data files",
      "Debug and structure multi-file projects",
      "Progress naturally into data and AI coursework",
    ],
    suitedTo: "Anyone starting programming, and students preparing for data, automation or AI tracks.",
  },
  {
    slug: "django",
    title: "Django",
    category: "Web Development",
    tagline: "Professional web applications in Python.",
    level: "Intermediate",
    status: "listed",
    summary:
      "Build secure, database-driven web applications with Django — models, views, templates, authentication and deployment.",
    overview: [
      "Django is a mature Python web framework used by large platforms worldwide, praised for security, batteries-included tooling and clean architecture. This course teaches web fundamentals first — HTTP, request/response, MVC thinking — then applies them inside real Django projects.",
      "Students design data models, build views and templates, handle forms and user authentication, and carry a project through to a deployable state. The course assumes basic Python; students without it are guided through a fast-track primer.",
    ],
    indicativeModules: [
      {
        module: "Web Foundations",
        topics: ["How the web works", "HTTP, requests and responses", "Django project structure"],
      },
      {
        module: "Application Core",
        topics: ["Models and the ORM", "Views, URLs and templates", "Forms and validation"],
      },
      {
        module: "Auth & Admin",
        topics: ["User authentication", "Permissions", "Django admin customisation"],
      },
      {
        module: "Production Practice",
        topics: ["Static files and settings", "Database migrations", "Deployment fundamentals"],
      },
    ],
    technologies: ["Python", "Django", "SQLite/PostgreSQL", "HTML/CSS", "Git"],
    outcomes: [
      "Architect a Django application from a blank folder",
      "Model relational data and query it through the ORM",
      "Implement login, permissions and secure forms",
      "Deploy a working web application",
    ],
    suitedTo: "Python-literate students moving into full-stack web development.",
  },
  {
    slug: "android-development",
    title: "Android Development",
    category: "Mobile Development",
    tagline: "Native Android apps with Kotlin-first practices.",
    level: "Intermediate",
    status: "listed",
    summary:
      "Native Android application development — UI construction, activities, data storage and publishing-ready project practice.",
    overview: [
      "Android is the world's most installed mobile platform. This course teaches native Android development with modern tooling: layouts and views, activity lifecycles, navigation, local persistence and integration with web services.",
      "Students build working applications on real devices and emulators, learning how apps are structured, debugged and packaged. The final project is a complete, installable application reviewed like a professional submission.",
    ],
    indicativeModules: [
      {
        module: "Android Foundations",
        topics: ["Project structure and Gradle", "Activities and lifecycles", "Layouts and views"],
      },
      {
        module: "App Construction",
        topics: ["Navigation between screens", "Recycler lists", "User input and dialogs"],
      },
      {
        module: "Data & Services",
        topics: ["Local storage options", "Fetching web APIs", "Background work basics"],
      },
      {
        module: "Project & Release",
        topics: ["Debugging on devices", "App signing and packaging", "Capstone Android project"],
      },
    ],
    technologies: ["Android Studio", "Kotlin/Java", "Gradle", "REST APIs"],
    outcomes: [
      "Build and run native Android applications",
      "Design multi-screen apps with clean navigation",
      "Persist data and consume remote APIs",
      "Package an app for distribution",
    ],
    suitedTo: "Students with Java or equivalent fundamentals who want to ship mobile apps.",
  },
  {
    slug: "flutter",
    title: "Flutter",
    category: "Mobile Development",
    tagline: "One codebase, polished apps on Android and iOS.",
    level: "Beginner to Intermediate",
    status: "listed",
    summary:
      "Cross-platform mobile development with Flutter — widgets, state management, navigation and cross-platform shipping.",
    overview: [
      "Flutter lets teams build natively compiled applications for Android, iOS and beyond from a single Dart codebase. The course begins with Dart essentials, then moves into Flutter's widget system, layout composition, state management and platform-aware design.",
      "Students rebuild UI challenges, integrate APIs and local storage, and finish with a cross-platform project that runs on both major mobile platforms from one codebase.",
    ],
    indicativeModules: [
      {
        module: "Dart & Widgets",
        topics: ["Dart language essentials", "Widget tree thinking", "Layouts and constraints"],
      },
      {
        module: "App Architecture",
        topics: ["Navigation and routing", "State management approaches", "Forms and validation"],
      },
      {
        module: "Data & Integration",
        topics: ["REST API consumption", "Local persistence", "Platform differences"],
      },
      {
        module: "Cross-Platform Project",
        topics: ["Polished UI rebuilds", "App iconography and theming", "Capstone mobile project"],
      },
    ],
    technologies: ["Flutter", "Dart", "Android/iOS targets", "REST APIs"],
    outcomes: [
      "Write structured Dart and compose widget trees",
      "Manage app state and navigation cleanly",
      "Ship one app to Android and iOS from one codebase",
      "Build pixel-accurate UI from design references",
    ],
    suitedTo: "Students who want mobile development breadth without maintaining two native codebases.",
  },
  {
    slug: "react-native",
    title: "React Native",
    category: "Mobile Development",
    tagline: "Mobile apps with the React skill set.",
    level: "Intermediate",
    status: "listed",
    summary:
      "Build mobile applications using React Native — components, navigation, native modules and published cross-platform apps.",
    overview: [
      "React Native brings the React programming model to mobile, letting developers build native-feeling iOS and Android apps in JavaScript and React. The course covers React fundamentals where needed, then moves into React Native's component system, navigation, gestures and device APIs.",
      "Project work emphasises what teams actually ship: sensible state structure, responsive layouts, API integration and app-store-ready packaging.",
    ],
    indicativeModules: [
      {
        module: "React Refresher",
        topics: ["Components and props", "State and hooks", "Thinking in components"],
      },
      {
        module: "React Native Core",
        topics: ["Core components", "StyleSheet layout", "Lists and images"],
      },
      {
        module: "Mobile Experience",
        topics: ["Navigation stacks and tabs", "Gestures and animations", "Device APIs"],
      },
      {
        module: "Ship-Ready Project",
        topics: ["API-driven features", "Offline handling", "Capstone project build"],
      },
    ],
    technologies: ["React Native", "JavaScript/TypeScript", "Expo tooling", "REST APIs"],
    outcomes: [
      "Translate React knowledge into mobile apps",
      "Build multi-screen native-feeling applications",
      "Integrate APIs, storage and device features",
      "Prepare an app for store submission",
    ],
    suitedTo: "Web developers extending React skills to mobile, and students targeting cross-platform roles.",
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    category: "Computer Science Core",
    tagline: "From data to trained, evaluated models.",
    level: "Intermediate to Advanced",
    status: "listed",
    summary:
      "Practical machine learning with Python — data preparation, classical algorithms, model evaluation and honest assessment of AI systems.",
    overview: [
      "This course teaches machine learning as an engineering discipline: understanding data, selecting algorithms, training models and — critically — evaluating them honestly. Students work with real tabular datasets end-to-end using Python's scientific stack.",
      "The emphasis is on fundamentals that make later AI work — including the AI Academy's applied programmes — genuinely comprehensible. Students learn what a model can and cannot be trusted to do.",
    ],
    indicativeModules: [
      {
        module: "Data Foundations",
        topics: ["Data collection and cleaning", "Exploratory analysis", "Feature thinking"],
      },
      {
        module: "Core Algorithms",
        topics: ["Regression", "Classification", "Clustering"],
      },
      {
        module: "Evaluation & Improvement",
        topics: ["Train/test discipline", "Metrics and error analysis", "Overfitting and tuning"],
      },
      {
        module: "Applied Project",
        topics: ["End-to-end ML mini project", "Presenting results honestly", "Deployment awareness"],
      },
    ],
    technologies: ["Python", "scikit-learn", "pandas", "NumPy", "Matplotlib"],
    outcomes: [
      "Prepare real data for machine learning",
      "Train, evaluate and compare standard models",
      "Diagnose why a model underperforms",
      "Communicate results with defensible numbers",
    ],
    suitedTo: "Python-comfortable students moving into data science and AI engineering.",
  },
  {
    slug: "aws",
    title: "AWS & Cloud Fundamentals",
    category: "Cloud & DevOps",
    tagline: "Cloud concepts with hands-on AWS practice.",
    level: "Beginner to Intermediate",
    status: "listed",
    summary:
      "Cloud computing fundamentals and practical AWS services — compute, storage, networking and deployment basics for developers.",
    overview: [
      "Cloud skills are now baseline infrastructure literacy for developers. This course explains how cloud computing works — regions, availability, service models — and then works practically with AWS services used by development teams daily.",
      "Students provision resources, understand identity and permissions, deploy a simple application into the cloud and learn the cost and security awareness expected in professional environments.",
    ],
    indicativeModules: [
      {
        module: "Cloud Concepts",
        topics: ["Service and deployment models", "Global infrastructure", "Billing and cost awareness"],
      },
      {
        module: "Core AWS Services",
        topics: ["Compute and storage services", "Databases on AWS", "Networking essentials"],
      },
      {
        module: "Security & Access",
        topics: ["Identity and access management", "Policies and least privilege", "Shared responsibility model"],
      },
      {
        module: "Deployment Practice",
        topics: ["Deploying an application", "Monitoring basics", "Lab-driven exercises"],
      },
    ],
    technologies: ["AWS core services", "Linux basics", "IAM", "CLI tooling"],
    outcomes: [
      "Explain cloud models and AWS's service landscape",
      "Provision and manage core AWS resources",
      "Apply secure access principles",
      "Deploy and monitor a simple cloud application",
    ],
    suitedTo: "Developers and students adding cloud literacy to any technical track.",
  },
  {
    slug: "aspnet-csharp",
    title: "ASP.NET / C#",
    category: "Web Development",
    tagline: "Enterprise web development on Microsoft's stack.",
    level: "Intermediate",
    status: "listed",
    summary:
      "C# and ASP.NET for building robust web applications and services in the Microsoft ecosystem.",
    overview: [
      "C# and ASP.NET power a substantial share of enterprise software, particularly in organisations standardized on Microsoft technologies. This course teaches the C# language properly — types, LINQ, object orientation — then applies it to building web applications and APIs with ASP.NET.",
      "Students build data-driven web applications with clean separation of concerns, learning the patterns that ASP.NET interviews and teams expect.",
    ],
    indicativeModules: [
      {
        module: "C# Language",
        topics: ["Types and syntax", "Object-oriented C#", "LINQ and collections"],
      },
      {
        module: "ASP.NET Web Core",
        topics: ["MVC pattern", "Routing and controllers", "Razor views"],
      },
      {
        module: "Data & APIs",
        topics: ["Entity Framework basics", "Web API construction", "Validation and security"],
      },
      {
        module: "Enterprise Project",
        topics: ["Layered application structure", "Authentication", "Capstone web app"],
      },
    ],
    technologies: ["C#", "ASP.NET", "Entity Framework", "SQL Server/SQLite", "Visual Studio"],
    outcomes: [
      "Write modern, idiomatic C#",
      "Build MVC web applications end-to-end",
      "Expose and consume web APIs",
      "Model data with an ORM",
    ],
    suitedTo: "Students targeting enterprise software roles on the Microsoft stack.",
  },
  {
    slug: "php",
    title: "PHP",
    category: "Web Development",
    tagline: "Server-side web development that powers much of the internet.",
    level: "Beginner to Intermediate",
    status: "listed",
    summary:
      "PHP web development — from dynamic pages to database-driven applications with secure, modern practice.",
    overview: [
      "PHP runs a vast portion of the web's sites and remains a pragmatic first server-side language. The course starts with how the web and PHP fit together, then builds database-driven applications with forms, sessions and validation.",
      "Emphasis is on the modern PHP ecosystem and habits: structured code, prepared statements, and separating logic from presentation — with an eye toward frameworks like Laravel for further study.",
    ],
    indicativeModules: [
      {
        module: "Server-Side Foundations",
        topics: ["How PHP serves the web", "Forms and requests", "Sessions and state"],
      },
      {
        module: "Data-Driven Sites",
        topics: ["MySQL integration", "CRUD applications", "Prepared statements"],
      },
      {
        module: "Structure & Security",
        topics: ["Code organisation", "Input validation", "Common vulnerabilities and fixes"],
      },
      {
        module: "Applied Build",
        topics: ["Multi-page application project", "Reusable components", "Deployment basics"],
      },
    ],
    technologies: ["PHP", "MySQL", "HTML/CSS", "Apache/XAMPP"],
    outcomes: [
      "Build dynamic, database-backed web applications",
      "Handle forms, sessions and validation safely",
      "Structure PHP projects maintainably",
      "Understand the path to modern PHP frameworks",
    ],
    suitedTo: "Students seeking a direct, practical entry into server-side web development.",
  },
  {
    slug: "c-cpp",
    title: "C / C++",
    category: "Programming Languages",
    tagline: "Deep systems programming foundations.",
    level: "Beginner to Advanced",
    status: "listed",
    summary:
      "C and C++ for students who want to understand what languages actually do — memory, pointers and performance-level thinking.",
    overview: [
      "C and C++ remain the languages of operating systems, embedded software, game engines and performance-critical systems. More importantly for a learner, they make the machine visible: memory, addresses and cost become concrete.",
      "The course progresses from C fundamentals — compilation, pointers, memory management — into C++ with objects, the STL and RAII thinking. This is also the strongest possible preparation for data structures and campus technical interviews.",
    ],
    indicativeModules: [
      {
        module: "C Foundations",
        topics: ["Compilation and linking", "Pointers and arrays", "Memory management"],
      },
      {
        module: "Structured Programming",
        topics: ["Functions and modularity", "File handling", "Structs and design"],
      },
      {
        module: "C++ Layer",
        topics: ["Classes and objects", "STL containers and algorithms", "References and RAII"],
      },
      {
        module: "Systems Practice",
        topics: ["Debugging and tooling", "Performance awareness", "Capstone programs"],
      },
    ],
    technologies: ["C", "C++", "STL", "GCC/compiler toolchain"],
    outcomes: [
      "Explain memory, pointers and compilation concretely",
      "Write structured C of production quality",
      "Use C++ objects and the STL effectively",
      "Approach data structures with deep understanding",
    ],
    suitedTo: "Engineering students and anyone building serious CS foundations.",
  },
  {
    slug: "data-structures",
    title: "Data Structures & Algorithms",
    category: "Computer Science Core",
    tagline: "The subject technical interviews are actually built on.",
    level: "Intermediate",
    status: "listed",
    summary:
      "Core data structures and algorithms with an interview-practice orientation — arrays to graphs, complexity to clean implementation.",
    overview: [
      "Data structures and algorithms are the grammar of software problem-solving and the core of technical interviews. This course teaches each structure from first principles — what it is, why it exists, when to use it — then drills implementation and analysis.",
      "Students write every structure themselves, analyse complexity honestly, and practise the problem-solving patterns that interviews test. Language of instruction is C, C++ or Java depending on the batch's background.",
    ],
    indicativeModules: [
      {
        module: "Foundations",
        topics: ["Complexity analysis", "Arrays and strings", "Linked lists"],
      },
      {
        module: "Linear & Hierarchical",
        topics: ["Stacks and queues", "Trees and BSTs", "Hashing"],
      },
      {
        module: "Advanced Structures",
        topics: ["Heaps", "Graphs and traversals", "Sorting and searching"],
      },
      {
        module: "Problem Practice",
        topics: ["Pattern-based problem solving", "Interview-style exercises", "Timed assessments"],
      },
    ],
    technologies: ["C / C++ / Java", "Whiteboard-style reasoning", "Complexity analysis"],
    outcomes: [
      "Implement every core structure from scratch",
      "Choose the right structure for a given problem",
      "Analyse time and space complexity correctly",
      "Perform confidently in technical interviews",
    ],
    suitedTo: "Students preparing for placements and interviews; a companion to any programming track.",
  },
  {
    slug: "mern-stack",
    title: "MERN / MEAN Stack",
    category: "Web Development",
    tagline: "Full-stack JavaScript, end to end.",
    level: "Intermediate",
    status: "listed",
    summary:
      "Complete full-stack development with MongoDB, Express, React and Node — plus the MEAN variant with Angular for teams that prefer it.",
    overview: [
      "The MERN and MEAN stacks are the most in-demand JavaScript full-stack combinations in startup and product teams. This course covers the full pipeline: document data with MongoDB, APIs with Express and Node, and dynamic front-ends with React (or Angular for the MEAN variant).",
      "Students build a full application — data model, REST API, authentication, and a React front-end — finishing with a deployable portfolio project and a clear mental model of how every layer communicates.",
    ],
    indicativeModules: [
      {
        module: "Stack Foundations",
        topics: ["Node.js and the JS runtime", "Express routing and middleware", "MongoDB data modelling"],
      },
      {
        module: "API Layer",
        topics: ["REST design", "Authentication and JWT", "Validation and error handling"],
      },
      {
        module: "Front-End",
        topics: ["React components and state", "Data fetching", "Routing and forms"],
      },
      {
        module: "Full-Stack Project",
        topics: ["Integration and deployment", "Capstone MERN application", "Code review and presentation"],
      },
    ],
    technologies: ["MongoDB", "Express", "React", "Node.js", "Angular (MEAN variant)"],
    outcomes: [
      "Design and build a complete full-stack application",
      "Create secure REST APIs with authentication",
      "Model document-based data thoughtfully",
      "Deploy and present a portfolio-grade project",
    ],
    suitedTo: "Students with JavaScript basics targeting full-stack web developer roles.",
  },
];

/** Look up a course by its slug (used by /academics/[slug]). */
export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export const coursesByCategory = courseCategories.map((cat) => ({
  ...cat,
  courses: courses.filter((c) => c.category === cat.name),
}));
