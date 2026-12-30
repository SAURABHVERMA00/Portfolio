/* ------------------------------------------------------------------
   ALL SITE CONTENT LIVES HERE.
   Edit this file to change anything shown on the page — no backend.
   Icons are Boxicons class names: https://boxicons.com
------------------------------------------------------------------- */
const GITHUB = "https://github.com/SAURABHVERMA00";
const LINKEDIN = "https://www.linkedin.com/in/saurabh-verma-361a68250";

export const SITE = {
  name: "Saurabh Verma",
  initials: "SV",
  // photo: "assets/img/me.jpg",   // add a file + set this to replace the initials avatar
  photo: "/Image.jpeg",
  role: "Software Engineer",
  // phrases cycled by the typing effect in the hero
  typed: ["Software Engineer", "Backend Development", "Cloud & DevOps"],
  tagline:
    "I build scalable applications, develop backend systems, and work with modern cloud technologies to solve real-world engineering problems",
  about: [
    "I'm Saurabh, a software engineer passionate about building technology and solving engineering challenges. " +
      "I'm a Computer Science graduate from Chitkara University with hands-on experience in software engineering, " +
      "testing, backend development, cloud infrastructure, and distributed systems.",
    "My journey started with programming and full-stack development, where I developed an understanding of frontend " +
      "technologies, backend systems, databases, and application architecture. Over time, I expanded my interests into " +
      "cloud computing, distributed systems, DevOps, and data engineering.",
    "Through my professional experience, I've gained exposure to enterprise software testing, cloud environments, " +
      "CI/CD pipelines, Kubernetes, and data platform integrations. I believe in continuous learning, practical " +
      "implementation, and building projects that demonstrate real engineering skills rather than just theoretical knowledge.",
  ],
  email: "vermasaurabh19483@gmail.com",
  location: "India",
  resume: "", // e.g. "assets/resume.pdf" — shows a Download CV button when set

  socials: [
    { icon: "bxl-github", label: "GitHub", url: GITHUB },
    { icon: "bxl-linkedin", label: "LinkedIn", url: LINKEDIN },
    { icon: "bx-envelope", label: "Email", url: "mailto:vermasaurabh19483@gmail.com" },
  ],

  // Card beside the About text
  facts: [
    { icon: "bx-briefcase-alt-2", label: "Currently", value: "Software Engineer in Test at Beehyv Software Solutions" },
    { icon: "bxs-graduation", label: "Education", value: "B.E. Computer Science, Chitkara University" },
    { icon: "bx-map", label: "Location", value: "India" },
  ],
  exploring: ["AI/ML", "Cloud Infrastructure", "Kubernetes", "DevOps", "Backend Engineering"],

  services: [
    { icon: "bx-server", title: "Backend Development", text: "REST APIs and services with Node.js, Express.js and FastAPI, secured with JWT and RBAC." },
    { icon: "bx-cloud", title: "Cloud & DevOps", text: "Docker, Kubernetes, Helm across AWS environments." },
    { icon: "bx-test-tube", title: "Software Testing", text: "UI test automation with Playwright, API testing, regression testing, test case preparation and defect investigation." },
    { icon: "bx-git-merge", title: "CI/CD Workflows", text: "Jenkins and GitHub Actions pipelines, including Jenkins-based regression execution." },
    { icon: "bx-code-alt", title: "Full-Stack Development", text: "Web applications with React.js, Next.js, TypeScript and Tailwind CSS." },
    { icon: "bx-data", title: "Data & Machine Learning", text: "Analytics and ML with Pandas, NumPy and Scikit-learn." },
  ],

  projects: [
    {
      icon: "bx-bar-chart-alt-2", color: ["#5540af", "#8f6bff"],
      title: "E-commerce Sales Analytics Platform",
      text: "A data-driven analytics platform designed to analyze e-commerce sales, customer purchasing behaviour, product performance, and revenue trends.",
      tags: ["Python", "Pandas", "NumPy", "FastAPI", "React", "TypeScript"], url: GITHUB,
    },
    {
      icon: "bxs-school", color: ["#0f766e", "#34d399"],
      title: "MockPad – University Management Platform",
      text: "A microservices-based university management system with separate services for user management, attendance, and results.",
      tags: ["TypeScript", "Express.js", "Prisma", "PostgreSQL", "Kafka"], url: GITHUB,
    },
    {
      icon: "bx-cart-alt", color: ["#b45309", "#fbbf24"],
      title: "CommerceConnect – E-commerce Application",
      text: "A full-stack e-commerce platform featuring authentication, product management, shopping functionality, and payment integration.",
      tags: ["React", "Node.js", "Express.js", "MongoDB"], url: GITHUB,
    },
    {
      icon: "bx-cube-alt", color: ["#1d4ed8", "#60a5fa"],
      title: "Kubernetes Microservices Deployment",
      text: "Hands-on infrastructure and deployment work involving Kubernetes, Docker, Helm, and cloud environments, including deployment and management of microservices.",
      tags: ["Kubernetes", "Docker", "Helm", "Linux", "PostgreSQL"], url: GITHUB,
    },
    {
      icon: "bx-sun", color: ["#be185d", "#fb7185"],
      title: "Suncast – Solar Load Forecasting",
      text: "A machine learning project focused on forecasting solar energy load consumption using historical power-generation data.",
      tags: ["Python", "Flask", "MongoDB", "Random Forest"], url: GITHUB,
    },
  ],

  skillGroups: [
    { icon: "bx-code-curly", title: "Languages", items: ["Java", "C++", "JavaScript", "TypeScript", "Python", "SQL"] },
    { icon: "bx-layout", title: "Frontend", items: ["React.js", "HTML", "CSS", "Tailwind CSS"] },
    { icon: "bx-server", title: "Backend", items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT"] },
    { icon: "bx-data", title: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL"] },
    { icon: "bx-cloud", title: "Cloud & DevOps", items: ["Docker", "Kubernetes", "Helm", "Jenkins", "GitHub Actions", "Linux"] },
    { icon: "bx-brain", title: "Data & Machine Learning", items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"] },
    { icon: "bx-wrench", title: "Tools", items: ["Git", "GitHub", "Postman"] },
  ],

  // Work experience and education, newest first
  experience: [
    {
      company: "Beehyv Software Solutions", period: "April 2025 – Present", title: "Software Engineer in Test (SDET)",
      points: [
        "Work on enterprise software quality and regression testing for cloud-based data platforms.",
        "Contribute to Dremio Cloud regression testing and AWS Glue migration initiatives.",
        "Work with AWS S3, Athena, and cloud-based data integrations.",
        "Participate in CI/CD workflows and Jenkins-based regression execution.",
        "Work with Kubernetes, Helm, Linux, and cloud deployment environments.",
        "Troubleshoot infrastructure configurations and deployment-related issues.",
        "Perform API testing, test case preparation, and defect investigation.",
      ],
    },
    {
      company: "Chitkara University", period: "Graduation: 2026", title: "Bachelor of Engineering – Computer Science",
      points: ["Chitkara University, Punjab", "CGPA: 9.23"],
    },
  ],

  stats: [
    { icon: "bx-briefcase-alt-2", value: 5, label: "Featured Projects" },
    { icon: "bx-code-curly", value: 6, label: "Programming Languages" },
    { icon: "bx-cloud", value: 1, label: "Cloud Platforms" },
    { icon: "bxs-graduation", value: 9.23, label: "CGPA" },
  ],

  beyond: [
    { icon: "bx-brain", text: "Exploring AI and machine learning." },
    { icon: "bx-cloud-upload", text: "Learning cloud-native technologies and DevOps." },
    { icon: "bx-math", text: "Solving Data Structures and Algorithms problems." },
    { icon: "bx-network-chart", text: "Exploring distributed systems and backend architecture." },
    { icon: "bx-rocket", text: "Building practical projects and experimenting with new technologies." },
  ],

  contactIntro:
    "I'm always interested in connecting with developers, engineers, and people working on interesting technology. " +
    "Whether it's discussing software engineering, collaborating on projects, or exploring new opportunities, feel free to reach out.",
  contact: [
    { icon: "bx-envelope", label: "Email", value: "vermasaurabh19483@gmail.com", url: "mailto:vermasaurabh19483@gmail.com" },
    { icon: "bxl-linkedin", label: "LinkedIn", value: "linkedin.com/in/saurabh-verma-361a68250", url: LINKEDIN },
    { icon: "bxl-github", label: "GitHub", value: "github.com/SAURABHVERMA00", url: GITHUB },
    { icon: "bx-map", label: "Location", value: "India" },
  ],
};
