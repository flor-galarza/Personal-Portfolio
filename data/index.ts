export const DATA = {
  home: {
    hero: {
      name: "Florencia Galarza Maumary",
      title: "Data Science & Machine Learning",
      subtitle:
        "I’m interested in how careful data analysis turns complex information into clear insights and helps businesses make more accurate, well-informed decisions.",
    },
  },
  skills: {
    eyebrow: "FOCUS & EXPERIENCE",
    sectionTitle: "Turning data into better decisions",
    sectionDescription:
      "I’m building hands-on experience in data analysis and machine learning through research, insurance analytics, and real-world projects.",
    highlights: [
      {
        value: "DAAD KOSPIE",
        label:
          "Scholarship recipient · study and practical stay in Germany, 2026–27",
        icon: "lucide:graduation-cap",
      },
      {
        value: "2nd worldwide",
        label: "Huawei ICT Competition 2024–25 · Computing track",
        icon: "lucide:trophy",
      },
    ],
    areas: [
      {
        title: "Data analysis for business decisions",
        description:
          "Built an insurance data warehouse and interactive dashboards, uncovering a significant loss in the Premium plan and informing pricing, marketing, and audit recommendations.",
        icon: "lucide:chart-no-axes-combined",
        tools: ["Python", "pandas", "SQL", "Power BI", "Metabase"],
      },
      {
        title: "Machine Learning in research",
        description:
          "Applied machine learning to experimental water-treatment data and explored fraud-detection models, connecting technical analysis with real-world problems.",
        icon: "lucide:brain-circuit",
        tools: ["scikit-learn", "PyTorch", "Decision Trees", "Random Forest"],
      },
      {
        title: "Reliable data pipelines",
        description:
          "Developed an end-to-end ETL solution with a star-schema warehouse, data-quality rules, and audit logging—turning raw data into a dependable basis for analysis.",
        icon: "lucide:database",
        tools: ["ETL", "MySQL", "Data Warehousing", "Data Quality"],
      },
    ],
  },
  testimonials: {
    sectionTitle: "Recommendations",
    sectionDescription:
      "Words from professors and mentors on my academic work, research, and team projects",
    items: [
      {
        id: 1,
        name: "Ing. José A. Fernández",
        role: "Professor at UTN-FRRe & Software Development Lead at Desarrollos NEA",
        content:
          "In Software Development and as mentor during the Huawei ICT Competition—where Florencia achieved 1st place in Latin America and 2nd place globally in China in Computing—she stood out for her analytical ability, teamwork, resilience, and dedication under high-demand scenarios.",
      },
      {
        id: 2,
        name: "Liliana Raquel Cuenca Pletsch",
        role: "Universidad Tecnológica Nacional (UTN-FRRe)",
        content:
          "Throughout her work as a research fellow at CInApTIC on agile software processes and in academic and high-level competitions such as the Huawei ICT Competition, Florencia demonstrated strong commitment, initiative, leadership, and an analytical mindset.",
      },
    ],
  },
  about: {
    profile: {
      name: "Florencia Galarza Maumary",
      title: "Information Systems Engineering Student & Project / Data Enthusiast",
      image: "/Foto.jpeg",
      description: [
        "Final-year Information Systems Engineering student (UTN, Argentina) and DAAD KOSPIE scholarship holder, currently spending the 2026/27 academic year at TU Dresden after an intensive German course at the Herder-Institut Leipzig.",
        "My studies in advanced agile methods, data engineering, and systems development—together with team projects such as Vito and Esnal—have given me a solid foundation in planning, coordinating, and delivering work.",
        "As a second-place finisher at the Huawei ICT Competition Global Final, I enjoy organizing teams, performing under tight deadlines, and contributing across project management, data analytics, and software development.",
      ],
    },
    education: [
      {
        title:
          "Technische Universität Dresden — Exchange Semester (Computer Science)",
        date: "10/2026 - 03/2027",
        icon: "mdi:school-outline",
        description:
          "Exchange semester at the Faculty of Computer Science in Dresden, Germany, with coursework in Machine Learning, Deep Learning for Vision, and Scalable Data Engineering.",
      },
      {
        title:
          "Universidad Tecnológica Nacional (UTN) — B.Sc. Information Systems Engineering",
        date: "03/2022 - 12/2027 (expected)",
        icon: "mdi:school",
        description:
          "Final-semester student focused on Data Analysis, Software Engineering and Quality, Systems Design and Development, Agile Methods, and Information Systems Management.",
      },
      {
        title:
          "UEGP N° 19 'Don Bosco' — Secondary School Diploma (Natural Sciences)",
        date: "03/2017 - 12/2021",
        icon: "mdi:palette",
        description:
          "Completed secondary education with a focus on Natural Sciences in Resistencia, Argentina.",
      },
    ],
    experience: [
      {
        title: "Freelance Software Developer — Esnal (Insurance Broker)",
        date: "03/2026 - 10/2026",
        icon: "mdi:briefcase",
        description:
          "Developed a quotation and management system automating insurance quotes across multiple insurer portals in a Scrum team using Jira, ClickUp, Astro, React, and TypeScript.",
      },
      {
        title:
          "Research Fellow — Machine Learning for Adsorption Data (GISTAQ, UTN)",
        date: "04/2025 - 12/2025",
        icon: "mdi:monitor-dashboard",
        description:
          "Applied machine learning to experimental plug-flow adsorption reactor data to estimate breakthrough curves for drinking-water pollutant removal in an interdisciplinary chemistry and CS team.",
      },
      {
        title: "Teaching Assistant — Algorithms and Data Structures (UTN)",
        date: "03/2023 - 12/2025",
        icon: "mdi:code-tags",
        description:
          "Supported instructors in lectures and grading while mentoring students in programming fundamentals and algorithmic problem solving.",
      },
    ],
    technologies: {
      dataAndAnalytics: {
        description:
          "I work with Python data stacks, SQL, ETL pipelines, data warehousing, and BI dashboards.",
        tools: [
          { name: "Python", icon: "logos:python" },
          { name: "MySQL", icon: "logos:mysql-icon" },
          { name: "PostgreSQL", icon: "logos:postgresql" },
          { name: "PyTorch", icon: "logos:pytorch-icon" },
          { name: "Power BI", icon: "logos:microsoft-power-bi" },
          { name: "Jupyter", icon: "logos:jupyter" },
        ],
      },
      softwareAndDevops: {
        description:
          "I develop web and mobile applications and automate CI/CD workflows across Git and cloud tools.",
        tools: [
          { name: "TypeScript", icon: "logos:typescript-icon" },
          { name: "JavaScript", icon: "logos:javascript" },
          { name: "React", icon: "logos:react" },
          { name: "Git", icon: "logos:git-icon" },
          { name: "GitHub", icon: "logos:github-icon" },
          { name: "Docker", icon: "logos:docker-icon" },
        ],
      },
      projectManagement: {
        description:
          "I coordinate agile sprints, backlogs, documentation, and QA across engineering teams.",
        tools: [
          { name: "Jira", icon: "logos:jira" },
          { name: "Confluence", icon: "logos:confluence" },
          { name: "Linux", icon: "logos:linux-tux" },
        ],
      },
    },
  },
  projects: {
    sectionTitle: "Featured Projects",
    sectionDescription:
      "A selection of my projects across data engineering, health & web applications, and CI/CD automation",
    work: [
      {
        id: 1,
        title: "Insurance Data Warehouse",
        description:
          "ETL pipeline in Python integrating CSV insurance data into a dimensional model on MySQL with Metabase analytics.",
        image: "/DataWareHouse/9.png",
        gallery: [
          "/DataWareHouse/2.png",
          "/DataWareHouse/5.png",
          "/DataWareHouse/6.png",
          "/DataWareHouse/9.png",
          "/DataWareHouse/15.png",
          "/DataWareHouse/23.png",
          "/DataWareHouse/25.png",
          "/DataWareHouse/34.png",
          "/DataWareHouse/35.png",
          "/DataWareHouse/40.png",
          "/DataWareHouse/41.png",
          "/DataWareHouse/43.png",
          "/DataWareHouse/47.png",
          "/DataWareHouse/49.png",
        ],
        category: "Data & Analytics",
        details:
          "Developed and tuned components of a Python ETL pipeline that ingests insurance data from CSV files, cleans it, and organizes it into a dimensional model on MySQL, paired with analytical queries and Metabase visualizations to explore policies and claims.",
        github: "https://github.com/IanNunez21/DataWarehouse_Seguros",
        tech: [
          { name: "Python", icon: "logos:python" },
          { name: "MySQL", icon: "logos:mysql-icon" },
          { name: "SQL", icon: "mdi:database" },
          { name: "Metabase", icon: "mdi:chart-bar" },
        ],
      },
      {
        id: 2,
        title: "Vito — Health Monitoring Mobile App",
        description:
          "Mobile health app aggregating Google Health Connect metrics into dashboards, trends, and smart alerts.",
        image: "/vito/3.jpg",
        gallery: [
          "/vito/3.jpg",
          "/vito/4.jpg",
          "/vito/5.jpg",
          "/vito/6.jpg",
          "/vito/7.jpg",
          "/vito/8.jpg",
          "/vito/1.jpg",
          "/vito/2.jpg",
        ],
        category: "Applications",
        details:
          "Collaborated on a mobile application that collects health metrics from Google Health Connect and presents them as dashboards, trends, and alerts, contributing to the machine-learning-oriented data structure and its synchronization with Supabase models and schema.",
        github: "https://github.com/VITO-org/Vito-App-Android",
        tech: [
          { name: "React Native", icon: "logos:react" },
          { name: "TypeScript", icon: "logos:typescript-icon" },
          { name: "Kotlin", icon: "logos:kotlin-icon" },
          { name: "Health Connect", icon: "mdi:heart-pulse" },
          { name: "Supabase", icon: "logos:supabase-icon" },
        ],
      },
      {
        id: 3,
        title: "CI/CD Workflow Automation",
        description:
          "Automated build validation, staging/production deployments, and Jira task status synchronization.",
        image: "/CICD/1.jpeg",
        gallery: ["/CICD/1.jpeg"],
        category: "DevOps & Automation",
        details:
          "Configured and improved continuous integration and delivery pipelines for web and mobile projects, covering code and build checks, automated deployments to staging and production, and Jira issue status synchronization.",
        github: "https://github.com/flor-galarza/utn-conversorUnidades-CI",
        tech: [
          { name: "GitHub Actions", icon: "logos:github-actions" },
          { name: "Node.js", icon: "logos:nodejs-icon" },
          { name: "TypeScript", icon: "logos:typescript-icon" },
          { name: "Gradle", icon: "logos:gradle" },
          { name: "Jira", icon: "logos:jira" },
          { name: "Render", icon: "simple-icons:render" },
          { name: "Netlify", icon: "logos:netlify-icon" },
        ],
      },
      {
        id: 4,
        title: "Chaco Sculpture Biennial Web Platform",
        description:
          "Full-stack platform for events, artists, and sculptures with role-based auth, gallery browsing, and voting.",
        image: "/Bienal/4.jpg",
        gallery: ["/Bienal/1.png", "/Bienal/2.png", "/Bienal/3.png", "/Bienal/4.jpg"],
        category: "Web Development",
        details:
          "Full-stack platform to manage events, artists, and artworks with role-based authentication and visitor features such as gallery exploration and voting, with frontend and API deployed to the cloud.",
        github: "https://github.com/flor-galarza/Bienal-UTN-Project",
        tech: [
          { name: "SvelteKit", icon: "logos:svelte-icon" },
          { name: "Node.js", icon: "logos:nodejs-icon" },
          { name: "Express", icon: "simple-icons:express" },
          { name: "MySQL", icon: "logos:mysql-icon" },
          { name: "JWT", icon: "simple-icons:jsonwebtokens" },
          { name: "Vercel", icon: "simple-icons:vercel" },
          { name: "Render", icon: "simple-icons:render" },
        ],
      },
    ],
  },
  contact: {
    heading:
      "Want to learn more about me, have advice to share, or think my profile could be a fit? I’d love to hear from you.",
    location: {
      address: "Dresden, Germany",
    },
  },
  morphingTexts: {
    about: ["Systems", "Data", "Agile"],
    projects: ["My Work", "Pipelines", "Apps", "Automation"],
    contact: ["Let's", "Build", "Together"],
  },
  navigation: [
    { name: "Home", href: "/", icon: "lucide:home" },
    { name: "About", href: "/about", icon: "lucide:user" },
    { name: "Projects", href: "/projects", icon: "lucide:folder-code" },
    { name: "Contact", href: "/contact", icon: "lucide:send" },
  ],
  footer: {
    name: "Florencia Galarza Maumary",
    description:
      "Information Systems Engineering student & DAAD KOSPIE fellow open to internships and collaborations.",
    contact: {
      email: "florencia.galarzamaumary@gmail.com",
      phone: "+49 159 05488167",
      location: "Dresden, Germany",
    },
    socialLinks: [
      {
        platform: "GitHub",
        url: "https://github.com/flor-galarza",
        icon: "mdi:github",
      },
      {
        platform: "LinkedIn",
        url: "https://linkedin.com/in/florencia-galarza-maumary-49925131a",
        icon: "mdi:linkedin",
      },
    ],
    services: [
      "Data & Analytics",
      "Project Coordination",
      "Full-Stack & Mobile Apps",
      "CI/CD Automation",
    ],
  },
};
