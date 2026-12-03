/* ==========================================================
   content.js  -  THE ONLY FILE YOU NEED TO EDIT FOR YOUR TEXT
   Change the words between the quotes "like this".
   Keep the quotes and the commas. Save with Ctrl + S.
   ========================================================== */

const SITE = {

  /* ---- Basic details ---- */
  name: "MUHAMMAD OMAN",
  role: "Full Stack Web Developer",
  intro: "I build clean, reliable web applications with Python and Django, from the database to the screen.",

  /* ---- About section ---- */
  about: "I am a Software Engineering student at Islamia University of Bahawalpur, Bahawalnagar Campus, preparing for a career as a full stack web developer. I am building my skills in Python and Django, and I add my best projects here as I complete them.",
  education: {
    title: "Software Engineering, Islamia University, Bahawalnagar",
    years: "8 semesters, expected graduation 2028"
  },
  learning: "Python, Django, databases, Git and GitHub",

  /* ---- Your photo ----
     1. Put your picture in the "images" folder, for example images/photo.jpg
     2. Change the line below to: photo: "images/photo.jpg",   */
  photo: "images/image.webp",

  /* ---- Skills (add or remove names, keep the commas) ---- */
  skills: ["HTML", "CSS", "JavaScript", "Python", "Django", "SQL", "Git and GitHub"],

  /* ---- Contact ---- */
  email: "omanadeveloper@gmail.com",
  links: [
    { label: "GitHub",   url: "https://github.com/Comrade-khan" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/oman-khan-868b6038b" },  
    { label: "YouTube",  url: "#" }
  ],

  /* ---- Projects ----
     To add a project: copy one whole block from { to }, put a comma after it,
     and paste it below. The newest project can go first. */
  projects: [
    {
      name: "Attendance Management System",
      description: "A Progressive Web App built with Django for managing university attendance across all 8 semesters, with separate dashboards for students, teachers and administrators.",
      tech: "Python, Django, PWA, HTML, CSS, JavaScript",
      demo: "#",
      code: "https://github.com/Comrade-khan/attendance-management-system",
      image: "images/ams.webp"
    },
    {
      name: "Developer Portfolio",
      description: "My personal portfolio, built from scratch with plain HTML, CSS and JavaScript, animated with GSAP and hosted on GitHub Pages.",
      tech: "HTML, CSS, JavaScript, GSAP",
      demo: "https://comrade-khan.github.io/portfolio/",
      code: "https://github.com/Comrade-khan/portfolio",
      image: "images/portfolio.webp"
    },
    {
      name: "Comrade Studio",
      description: "A production-ready exam preparation platform where students can purchase access to entire subjects or individual MCQ tests to practice and prepare for exams.",
      tech: "HTML5, CSS3, Vanilla JavaScript, Firebase Authentication, Cloud Firestore, Firebase Hosting",
      demo: "https://comrade-studio.web.app",
      code: "https://github.com/Comrade-khan/comrade-studio",
      image: "images/comrade-studio-dark.webp"
    },
    
  ]
};
