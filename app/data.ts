// All portfolio content lives here so the UI components stay purely presentational.
// Text is taken from the original site (see git history for app/components/*Section.tsx).

export type Link = { label: string; href: string };

export const profile = {
  name: "Hannah Lee",
  firstName: "Hannah",
  tagline: "CS @ USC · Psychology minor · Bay Area",
  intro:
    "I'm an undergraduate at the University of Southern California studying Computer Science with a minor in Psychology. I like building software that feels intuitive and genuinely improves people's lives, from mobile apps to full-stack web platforms.",
  email: "hlee4786@usc.edu",
  github: "https://github.com/hannahlee4786",
  linkedin: "https://www.linkedin.com/in/hannah-lee1107",
  headshot: "/images/aboutMe/headshot.jpg",
  now: "Project Manager @ USC Viterbi Makers, starting 2026–27",
  education: {
    school: "University of Southern California",
    detail: "Computer Science, Minor in Psychology",
    logo: "/images/aboutMe/usc-logo.png",
  },
  /**
   * Optional: drop a PDF into /public (e.g. /public/resume.pdf) and set the path here.
   * The Resume window then shows "Open PDF" / "Download" buttons.
   */
  resumePdf: undefined as string | undefined,
};

export const story = [
  "Hi! I'm Hannah Lee, an undergraduate at the University of Southern California studying Computer Science with a minor in Psychology. Ever since I was young, I've loved solving problems whether through math or spending hours figuring out Rubik's Cubes. That curiosity eventually led me to computer science in junior year of high school, where experiences like AP Computer Science A and Columbia University's Pre-College Program introduced me to the world of coding. Since then, I've continued exploring software development through coursework, projects, and experience.",
  "Alongside Computer Science, I chose to minor in Psychology because I want to better understand how people think, behave, and interact with the world around them. I believe that understanding the human experience is essential to creating technology that is intuitive, meaningful, and genuinely improves people's lives.",
  "Outside of academics and tech, I'm a Bay Area native who enjoys discovering new cafés and visiting art museums like SFMOMA and the Legion of Honor. My mom introduced me to art from a young age, and that appreciation for creativity and design has stayed with me ever since.",
];

export const photos = [
  { src: "/images/aboutMe/moma2.jpg", caption: "@sfmoma", alt: "Hannah at SFMOMA" },
  { src: "/images/aboutMe/mango-shaved-ice.png", caption: "mangooo", alt: "Mango shaved ice with Jellycats" },
  { src: "/images/aboutMe/ocean.JPG", caption: "@rockaway beach", alt: "Hannah with an ocean view" },
];

export const stack: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Swift", "TypeScript", "JavaScript", "Python", "Java", "SQL", "HTML", "CSS"] },
  { label: "Frameworks", items: ["SwiftUI", "React Native", "Next.js", "Spring Boot"] },
  { label: "Data & Cloud", items: ["Firebase", "MongoDB", "MySQL", "AWS"] },
  { label: "Testing", items: ["JUnit", "Jest", "Selenium", "Cucumber"] },
];

export type SubProject = {
  name: string;
  dates: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  links: Link[];
  tags: string[];
};

export type Experience = {
  id: string;
  role: string;
  org: string;
  url: string;
  dates: string;
  logo: string;
  summary: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  projects: SubProject[];
  /** Condensed bullet points (from the paragraphs above) for the Résumé window. */
  resume: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    id: "illoominate",
    role: "Software Engineer Intern",
    org: "Bright Start Ed-Tech (illoominate)",
    url: "https://www.illoominate.net/",
    dates: "Sept 2025 – Jan 2026",
    logo: "/images/experiences/illoominate-logo.png",
    summary: "Backend microservices and REST APIs for a family-focused learning app.",
    paragraphs: [
      "Last fall, I had the opportunity to work as a Software Engineer Intern at Bright Start Ed-Tech (illoominate), where I contributed to the backend of a mobile application designed to strengthen parent-child relationships through educational activities and personalized learning experiences.",
      "I built and deployed scalable backend microservices using TypeScript and AWS, designed RESTful APIs to power the mobile application, and collaborated closely with a five-engineer team to ship reliable, production-ready features. Working on a product built to support families showed me how thoughtful technology can create meaningful everyday experiences and reinforced my passion for developing software that puts people first.",
    ],
    projects: [],
    resume: [
      "Built and deployed scalable backend microservices using TypeScript and AWS",
      "Designed RESTful APIs powering a mobile app that strengthens parent-child relationships through educational activities",
      "Collaborated closely with a five-engineer team to ship reliable, production-ready features",
    ],
    tags: ["TypeScript", "AWS"],
  },
  {
    id: "makers",
    role: "Software Engineer → Project Manager",
    org: "USC Viterbi Makers",
    url: "https://viterbimakers.usc.edu/",
    dates: "Sept 2024 – present",
    logo: "/images/experiences/makers-logo.png",
    summary: "Mobile, computer vision, and full-stack projects with multidisciplinary teams.",
    paragraphs: [
      "Since September 2024, I've been a Software Engineer with USC Viterbi Makers, a student engineering organization where multidisciplinary teams collaborate to build innovative projects that combine software, hardware, and embedded systems. Over the past two years, I've worked on projects spanning mobile development, computer vision, AI, embedded systems, and full-stack applications while collaborating closely with students from a variety of engineering disciplines.",
      "These experiences have strengthened both my technical and teamwork skills, and beginning in the 2026-2027 academic year, I'll be serving as a Project Manager, where I'll mentor fellow engineers and help guide projects from concept to completion.",
    ],
    image: "/images/experiences/makers.JPG",
    imageAlt: "USC Viterbi Makers team",
    projects: [
      {
        name: "Dance Cam",
        dates: "Sept 2024 – April 2025",
        paragraphs: [
          "My first project, Dance Cam, was an interactive iOS application that combined computer vision with robotics to create a fun, real-time dance experience. I developed the app in Swift and SwiftUI using MediaPipe Pose Landmarker and AVCam, implementing features such as a countdown timer before recording, support for uploading and playing custom music during recordings, and configurable multi-person pose tracking.",
          "I also collaborated with my team to integrate the application with a Raspberry Pi-controlled robot, enabling synchronized, low-latency interactions between the mobile app and hardware. Working on Dance Cam introduced me to the challenges of building responsive, real-time applications while showing me how software and robotics can come together to create engaging user experiences.",
        ],
        image: "/images/experiences/dance-cam-app.png",
        imageAlt: "Dance Cam app screenshot",
        links: [
          { label: "GitHub", href: "https://github.com/uscmakers/DanceCam" },
          {
            label: "Slides",
            href: "https://docs.google.com/presentation/d/1t-3-cZh6xX9y0qW-H7oV3bZbj8hSNAJys3l-452tSAM/edit?usp=sharing",
          },
        ],
        tags: ["Swift", "SwiftUI", "MediaPipe", "Raspberry Pi"],
      },
      {
        name: "FIFO",
        dates: "Sept 2025 – May 2026",
        paragraphs: [
          "My second project, FIFO, focused on helping users better manage groceries and reduce food waste through a smart inventory management system. I developed several core features for the React Native application, including Firebase Authentication for secure user accounts and a barcode scanner that retrieves product information and allows users to save items directly to Firestore. I also implemented deep linking between the inventory application and a Unity-based streak game, creating a seamless experience across both apps.",
          "To support automated inventory tracking, I integrated the React Native application with our machine learning pipeline using ngrok, allowing detected additions and removals of grocery items to synchronize with Firestore in real time. Through FIFO, I gained valuable experience building full-stack mobile applications and reinforced my passion for creating technology that solves meaningful, everyday problems.",
        ],
        image: "/images/experiences/fifo-fridge.jpg",
        imageAlt: "FIFO smart fridge setup",
        links: [
          { label: "GitHub", href: "https://github.com/uscmakers/FIFO" },
          { label: "Slides", href: "https://canva.link/6uc5mvtc7360lgo" },
        ],
        tags: ["React Native", "TypeScript", "Firebase", "Unity"],
      },
    ],
    resume: [
      "Project Manager starting 2026–27: mentoring fellow engineers and guiding projects from concept to completion",
      "Dance Cam (Sept 2024 – April 2025): built an iOS app in Swift/SwiftUI with MediaPipe Pose Landmarker and AVCam, featuring recording countdowns, custom music, and configurable multi-person pose tracking, synced with low latency to a Raspberry Pi-controlled robot",
      "FIFO (Sept 2025 – May 2026): built Firebase Authentication, a barcode scanner that saves items to Firestore, and deep linking into a Unity streak game in React Native; integrated the ML pipeline via ngrok for real-time inventory sync",
    ],
    tags: ["Swift", "SwiftUI", "React Native", "TypeScript", "Firebase", "Raspberry Pi"],
  },
];

export type ProjectKind = "mobile" | "web";

export type Project = {
  id: string;
  title: string;
  kind: ProjectKind;
  context?: string;
  badge?: string;
  dates?: string;
  blurb: string;
  description: string;
  icon?: string;
  image?: string;
  imageAlt?: string;
  tags: string[];
  links: Link[];
};

export const projects: Project[] = [
  {
    id: "mindlog",
    title: "MindLog",
    kind: "web",
    context: "AthenaHacks",
    badge: "MLH Best Use of MongoDB Atlas",
    blurb: "AI-powered wellness journal with contactless biometric stress sensing.",
    description:
      "An AI-powered wellness journal developed for AthenaHacks that combines contactless biometric stress sensing with personalized daily reflections. Using Gemini, MongoDB, Presage, Elevenlabs, and Next.js, the app transforms voice and/or text journal entries into AI-generated summaries, affirmations, gratitude lists, and music recommendations while tracking stress trends over time. Our team was awarded [MLH] Best Use of MongoDB Atlas for creating an end-to-end platform that encourages mindful reflection in a more supportive and personalized way.",
    icon: "/images/projects/mindlog-app-icon.png",
    image: "/images/projects/mindlog-journal.png",
    imageAlt: "MindLog journal page",
    tags: ["Next.js", "MongoDB", "Gemini", "Presage", "ElevenLabs", "Python"],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/mindlog-f5nx08" },
      { label: "Demo", href: "https://glyph-siesta-70918141.figma.site/" },
    ],
  },
  {
    id: "lebron",
    title: "LeBron Alarm",
    kind: "mobile",
    context: "Club project",
    badge: "1st Place",
    blurb: "Social alarm app: make three basketball shots to dismiss.",
    description:
      "A React Native, social alarm app developed as part of a collaborative club project. Schedule alarms for yourself or send alarms to friends. Instead of the traditional snooze button, make three basketball shots to dismiss the alarm. The app also has chat experiences with LeBron James, Bronny James, and Luka Dončić. Our project was awarded 1st Place!",
    image: "/images/projects/lebron-app.png",
    imageAlt: "LeBron Alarm app screenshot",
    tags: ["React Native", "JavaScript", "Firebase"],
    links: [{ label: "GitHub", href: "https://github.com/hannahlee4786/LebronAlarmApp" }],
  },
  {
    id: "dancecam",
    title: "Dance Cam",
    kind: "mobile",
    context: "Viterbi Makers",
    dates: "Sept 2024 – April 2025",
    blurb: "iOS app pairing real-time pose tracking with a Raspberry Pi robot.",
    description: experience[1].projects[0].paragraphs.join("\n\n"),
    icon: "/images/projects/dance-cam-icon.jpg",
    image: "/images/experiences/dance-cam-app.png",
    imageAlt: "Dance Cam app screenshot",
    tags: ["Swift", "SwiftUI", "MediaPipe", "Raspberry Pi"],
    links: experience[1].projects[0].links,
  },
  {
    id: "moodify",
    title: "Moodify",
    kind: "mobile",
    blurb: "Post a daily song with a caption and mood.",
    description:
      "A full-stack iOS application built with SwiftUI, Firebase, and Spotify's Web API that allows users to post a daily song alongside a caption and mood. The app features Spotify authentication, real-time cloud data storage, and music search integration, providing a seamless social experience centered around music.",
    icon: "/images/projects/moodify-app-icon.jpg",
    image: "/images/projects/moodify-search.png",
    imageAlt: "Moodify search screen",
    tags: ["SwiftUI", "Firebase", "Spotify API"],
    links: [{ label: "GitHub", href: "https://github.com/hannahlee4786/Moodify" }],
  },
  {
    id: "fifo",
    title: "FIFO",
    kind: "mobile",
    context: "Viterbi Makers",
    dates: "Sept 2025 – May 2026",
    blurb: "Smart grocery inventory to reduce food waste.",
    description: experience[1].projects[1].paragraphs.join("\n\n"),
    icon: "/images/projects/fifo-app-icon.png",
    image: "/images/experiences/fifo-fridge.jpg",
    imageAlt: "FIFO smart fridge setup",
    tags: ["React Native", "TypeScript", "Firebase", "Unity"],
    links: experience[1].projects[1].links,
  },
  {
    id: "mealshare",
    title: "MealShare",
    kind: "web",
    context: "Course project",
    blurb: "Plan meals with friends: recipes, events, allergen-aware planning.",
    description:
      "A full-stack web application that makes planning meals with friends easier by allowing users to search for recipes, save favorites, and create events with invitations. As part of a Software Engineering group project, we implemented features such as secure authentication, recipe search, shopping list generation, allergen-aware event planning, and extensive unit and acceptance testing.",
    image: "/images/projects/mealshare-mymeals.png",
    imageAlt: "MealShare My Meals screen",
    tags: ["Java", "Spring Boot", "MySQL", "JUnit", "Selenium"],
    links: [{ label: "GitHub", href: "https://github.com/hannahlee4786/MealShare" }],
  },
  {
    id: "website",
    title: "This website",
    kind: "web",
    blurb: "This portfolio, now a macOS-style desktop.",
    description:
      "Inspired by the cute corkboard aesthetic on Pinterest, I wanted to create a portfolio that feels warm and personal while showcasing the projects and experiences I've worked on over the past few years. I hope this gives everyone a glimpse into not only what I've built, but also who I am as both an engineer and a person :)",
    tags: ["Next.js", "TypeScript", "HTML", "CSS"],
    links: [
      { label: "GitHub", href: "https://github.com/hannahlee4786/HannahLee" },
      { label: "Inspiration", href: "https://www.pinterest.com/pin/424534702396786353/" },
    ],
  },
];
