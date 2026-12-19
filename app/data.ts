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
  now: "Project Manager @ USC Viterbi Makers",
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
  "hi! i'm hannah lee, an undergraduate studying computer science at the university of southern california.",
  "i've loved solving problems from a young age, whether it was working through math puzzles or spending hours figuring out how to solve a rubik’s cube. that curiosity eventually led me to computer science during my junior year of high school, when ap computer science a and columbia university's pre-college program introduced me to the world of programming. since then, i’ve continued exploring software development through coursework, personal projects, and hands-on experiences, finding joy in bringing ideas to life through code.",
  "outside of tech, i’m a bay area native who loves discovering new cafés and restaurants (to add to my beli!) and visiting art museums, especially sfmoma and the legion of honor. my mom introduced me to art at a young age, and that appreciation for creativity and design has stayed with me ever since, shaping how i see the world and approach the things i build.",
];

export type Photo = { src: string; alt: string; caption: string };

/** Polaroids for the About scrapbook. Captions are from the original site. */
export const photos: Photo[] = [
  { src: "/images/aboutMe/moma2.jpg", caption: "@sfmoma", alt: "Hannah at SFMOMA" },
  { src: "/images/aboutMe/birthday.jpg", caption: "birthdayyy", alt: "Hannah with a strawberry cake at a birthday dinner" },
  { src: "/images/aboutMe/fair.jpg", caption: "@alameda fair", alt: "Hannah at the Alameda fair" },
  { src: "/images/aboutMe/friend.JPG", caption: "fight on!!", alt: "Hannah and a friend in USC sweatshirts at a football game" },
  { src: "/images/aboutMe/baby.jpg", caption: "@golden gate bridge", alt: "Hannah as a baby with her parents at the Golden Gate Bridge" },
  { src: "/images/aboutMe/scope-eboard.JPG", caption: "f26 scope eboard", alt: "The SCOPE executive board making heart hands at sunset" },
];

export const photoStrip = { src: "/images/aboutMe/photo-strip.jpg", alt: "Photo strip with a friend" };

/** Stickers from the original About page (descriptions are the original alt text). */
export const stickers: { src: string; label: string }[] = [
  { src: "/images/aboutMe/matcha.png", label: "matcha latte + rabbit jellycat" },
  { src: "/images/aboutMe/record.png", label: "newjeans record" },
  { src: "/images/aboutMe/rubiks-cube.png", label: "rubik's cube stamp" },
  { src: "/images/aboutMe/sonny-angels.png", label: "2 sonny angels" },
  { src: "/images/aboutMe/sf.png", label: "i ♥ sf" },
  { src: "/images/aboutMe/warriors-wax.png", label: "golden state warriors" },
  { src: "/images/projects/toy.png", label: "cute dog" },
  { src: "/images/aboutMe/calico-critter.png", label: "calico critter keychain" },
  { src: "/images/aboutMe/usc-logo.png", label: "usc felt logo" },
  { src: "/images/aboutMe/cake.png", label: "cake slice" },
  { src: "/images/aboutMe/sushi.png", label: "sushi" },
  { src: "/images/aboutMe/balloon.png", label: "flower balloon" },
];

/** Tiny "files" in the About section, each a short paragraph. */
export const notes: { file: string; text: string }[] = [
  {
    file: "currently.txt",
    text: "hi! i'm hannah lee, an undergraduate studying computer science at the university of southern california. i am currently a software engineer + project manager @ usc viterbi makers and the director of events @ usc scope!",
  },
  {
    file: "origin-story.txt",
    text: "i've loved solving problems from a young age, whether it was working through math puzzles or spending hours figuring out how to solve a rubik’s cube. that curiosity eventually led me to computer science in high school, when ap computer science a and columbia university's pre-college program introduced me to the world of programming. since then, i’ve continued exploring software development through coursework, personal projects, and hands-on experiences, finding joy in bringing ideas to life through code.",
  },
  {
    file: "interests.txt",
    text: "outside of tech, i’m a bay area native who loves discovering new cafés and restaurants (to add to my beli!) and visiting art museums, especially sfmoma and the legion of honor. my mom introduced me to art at a young age, and that appreciation for creativity and design has stayed with me ever since, shaping how i see the world and approach the things i build.",
  },
];

/** Wax-seal stamps for the tech stack (assets from the original site). */
export const stamps: { label: string; src: string }[] = [
  { label: "Swift", src: "/images/experiences/swift-wax.png" },
  { label: "SwiftUI", src: "/images/experiences/swiftui-wax.png" },
  { label: "TypeScript", src: "/images/experiences/typescript-wax.png" },
  { label: "JavaScript", src: "/images/projects/javascript-wax.png" },
  { label: "Python", src: "/images/projects/python.png" },
  { label: "Java", src: "/images/projects/java-wax.png" },
  { label: "React Native", src: "/images/experiences/react-native.png" },
  { label: "Next.js", src: "/images/projects/nextjs.png" },
  { label: "Spring Boot", src: "/images/projects/springboot-wax.png" },
  { label: "Firebase", src: "/images/experiences/firebase.png" },
  { label: "MongoDB", src: "/images/projects/mongodb.png" },
  { label: "MySQL", src: "/images/projects/mysql.png" },
  { label: "AWS", src: "/images/experiences/aws-wax.png" },
  { label: "HTML", src: "/images/projects/html.png" },
  { label: "CSS", src: "/images/projects/css.png" },
];

/** Hand-made letters from the original site, used as headings. [file, width, height] */
export type Letter = { src: string; w: number; h: number };
const letters = (dir: string, list: [string, number, number][]): Letter[] =>
  list.map(([n, w, h]) => ({ src: `/images/${dir}/${n}.png`, w, h }));

export const letterSets = {
  // Ransom-note cut-outs: H a n n a h L e e
  name: letters("aboutMe", [
    ["h1", 223, 253], ["a1", 219, 255], ["n1", 123, 180], ["n2", 174, 202], ["a2", 161, 186],
    ["h2", 188, 218], ["l1", 178, 210], ["e1", 170, 187], ["e2", 164, 186],
  ]),
  // Denim patches
  projects: letters("projects", [
    ["p", 228, 281], ["r", 172, 218], ["o", 203, 221], ["j", 156, 351],
    ["e", 192, 228], ["c", 190, 224], ["t", 192, 276], ["s", 184, 228],
  ]),
  // Letter beads (+ star)
  experience: letters("experiences", [
    ["e", 107, 109], ["x", 111, 112], ["p", 111, 111], ["e", 107, 109], ["r", 109, 111],
    ["i", 111, 112], ["e", 107, 109], ["n", 113, 113], ["c", 106, 108], ["e", 107, 109], ["star", 111, 114],
  ]),
};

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
  caption?: string;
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
  /** Ticket stub the dates are printed on (from the original site). */
  ticket: string;
  summary: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  /** Extra polaroid shown beside the main photo. */
  polaroid?: { src: string; alt: string; caption: string };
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
    ticket: "/images/experiences/blue-ticket.png",
    summary: "Backend microservices and REST APIs for a family-focused learning app.",
    paragraphs: [
      "bright start ed-tech is the company behind illoominate, a subscription-based mobile app for parents. it brings together parent-child activities, daily affirmations, and a library of articles, videos, podcasts, and webinars, along with a private journal and a community where parents can connect.",
      "as a software engineer intern on a five-engineer team, i worked on the backend for the journal and community features. i built the journal service from api design through deployment, giving parents a private place to write and revisit their entries. i also developed the community service, which covers posts, comments, messaging, and reporting, and checks that a user has an active subscription before letting them in.",
    ],
    projects: [],
    resume: [
      "built and deployed a serverless journal microservice in typescript on aws lambda, api gateway, and dynamodb, with five rest endpoints for creating, reading, updating, and deleting entries",
      "secured the journal api with amazon cognito jwt authentication, so parents can only access their own entries",
      "developed a subscription-gated community microservice for posts, comments, and messaging, using a single-table dynamodb design and amazon ses email alerts for reported posts",
    ],
    tags: ["TypeScript", "Node.js", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito"],
  },
  {
    id: "makers",
    role: "Software Engineer → Project Manager",
    org: "USC Viterbi Makers",
    url: "https://viterbimakers.usc.edu/",
    dates: "Sept 2024 – present",
    logo: "/images/experiences/makers-logo.png",
    ticket: "/images/experiences/orange-ticket.png",
    summary: "Mobile, computer vision, and full-stack projects with multidisciplinary teams.",
    paragraphs: [
      "since september 2024, i've been a software engineer with usc viterbi makers, a student engineering organization where multidisciplinary teams collaborate to build innovative projects that combine software, hardware, and embedded systems. over the past two years, i've worked on projects spanning mobile development, computer vision, ai, embedded systems, and full-stack applications while collaborating closely with students from a variety of engineering disciplines.",
      "these experiences have strengthened both my technical and teamwork skills, and beginning in the 2026-2027 academic year, i'll be serving as a project manager, where i’ll be leading fellow engineers and help guide projects from concept to completion.",
    ],
    image: "/images/experiences/makers.JPG",
    imageAlt: "USC Viterbi Makers team",
    imageCaption: "spring showcase!!",
    polaroid: { src: "/images/experiences/fifo-fam.JPG", alt: "The FIFO team in matching pink shirts", caption: "fifo fam" },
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
        caption: "fifo fridge",
        links: [
          { label: "GitHub", href: "https://github.com/uscmakers/FIFO" },
          { label: "Slides", href: "https://canva.link/6uc5mvtc7360lgo" },
        ],
        tags: ["React Native", "TypeScript", "Firebase", "Unity"],
      },
    ],
    resume: [
      "project manager and software engineer to build multidisciplinary projects from concept to completion",
      "CP3AI - automated cup pong system (sept 2026 – present): building the software for an automated cup pong table: a swiftui app with firebase and google sign-in, a python game engine with a* path planning for collision-free cup movement, and a websocket server connecting the app, computer vision, and gantry",
      "FIFO - smart fridge system (sept 2025 – may 2026): built features for a react native fridge inventory app, including firebase authentication, a barcode scanner that saves items to firestore, deep linking into a unity streak game, and a websocket connection over ngrok that removes items detected by the ml pipeline",
      "DanceCam - iOS dance camera + robot (sept 2024 – apr 2025): developed an ios app in swift/swiftui for a robot that follows dancers as it films, adding multi-person pose tracking with mediapipe, recording countdowns, and custom music import",
    ],
    tags: ["Swift", "SwiftUI", "Python", "TypeScript", "React Native", "Firebase", "WebSockets", "MediaPipe"],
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
  /** Short, scannable contributions (condensed from the description). */
  highlights: string[];
  /** Paper color behind the preview: each project gets its own identity. */
  color: string;
  /** Hand-made title sign from the original site. */
  sign?: { src: string; alt: string };
  /** Second photo that peeks out on hover. */
  peek?: { src: string; alt: string; caption: string };
  /** Decorative sticker (alt text intentionally empty). */
  sticker?: string;
  /** Handwritten note shown next to the app icon. */
  iconNote?: string;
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
    highlights: [
      "Won MLH Best Use of MongoDB Atlas at AthenaHacks",
      "Turns voice or text journal entries into AI summaries, affirmations, gratitude lists and music recommendations",
      "Tracks stress trends over time with contactless biometric stress sensing",
    ],
    color: "#e6defa",
    sign: { src: "/images/projects/mindlog-sign.png", alt: "MindLog sign" },
    peek: { src: "/images/projects/mindlog-snapshot.png", alt: "MindLog snapshot", caption: "click to view ui" },
    sticker: "/images/projects/yellow-flower.png",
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
    highlights: [
      "Awarded 1st Place for a collaborative club project",
      "Dismiss alarms by making three basketball shots instead of hitting snooze",
      "Send alarms to friends, plus chats with LeBron James, Bronny James and Luka Dončić",
    ],
    color: "#fbe6a6",
    sign: { src: "/images/projects/lebron-alarm.png", alt: "LeBron Alarm sign" },
    sticker: "/images/projects/eight-ball.png",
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
    highlights: [
      "Built the iOS app in Swift and SwiftUI with MediaPipe Pose Landmarker and AVCam",
      "Recording countdowns, custom music uploads and configurable multi-person pose tracking",
      "Synced with a Raspberry Pi-controlled robot for low-latency, real-time interaction",
    ],
    color: "#d5e5f6",
    sign: { src: "/images/projects/dance-cam.png", alt: "Dance Cam sign" },
    peek: { src: "/images/experiences/dance-cam-vehicle.png", alt: "Dance Cam vehicle", caption: "vehicle!" },
    sticker: "/images/experiences/dinosaur.png",
    iconNote: "app icon designed by me!",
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
    highlights: [
      "Full-stack iOS app: post a daily song alongside a caption and mood",
      "Spotify authentication and music search with Spotify's Web API",
      "Real-time cloud data storage with Firebase",
    ],
    color: "#f8dccb",
    sign: { src: "/images/projects/moodify-sign.png", alt: "Moodify sign" },
    peek: { src: "/images/projects/moodify-login.jpg", alt: "Moodify login page", caption: "login page!" },
    sticker: "/images/projects/hamster.png",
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
    highlights: [
      "Built Firebase Authentication and a barcode scanner that saves items to Firestore",
      "Deep linking between the inventory app and a Unity-based streak game",
      "Integrated the app with our ML pipeline via ngrok for real-time inventory sync",
    ],
    color: "#f7d3df",
    sign: { src: "/images/projects/fifo-sign.png", alt: "FIFO sign" },
    peek: { src: "/images/experiences/fifo-fam.JPG", alt: "The FIFO team", caption: "fifo fam!!" },
    sticker: "/images/projects/hippo.png",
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
    highlights: [
      "Recipe search, favorites, and events with invitations",
      "Shopping list generation and allergen-aware event planning",
      "Secure authentication backed by extensive unit and acceptance testing",
    ],
    color: "#dbe8cf",
    sign: { src: "/images/projects/mealshare-sign.png", alt: "MealShare sign" },
    peek: { src: "/images/projects/mealshare-login.png", alt: "MealShare login page", caption: "login page" },
    sticker: "/images/experiences/cookie.png",
  },
  {
    id: "website",
    title: "This website",
    kind: "web",
    blurb: "This portfolio: a digital scrapbook of my work.",
    description:
      "Inspired by the cute corkboard aesthetic on Pinterest, I wanted to create a portfolio that feels warm and personal while showcasing the projects and experiences I've worked on over the past few years. I hope this gives everyone a glimpse into not only what I've built, but also who I am as both an engineer and a person :)",
    image: "/images/aboutMe/header.jpg",
    imageAlt: "\"Hannah Lee\" spelled in cut-out letters",
    tags: ["Next.js", "TypeScript", "HTML", "CSS"],
    links: [
      { label: "GitHub", href: "https://github.com/hannahlee4786/HannahLee" },
      { label: "Inspiration", href: "https://www.pinterest.com/pin/424534702396786353/" },
    ],
    highlights: [
      "A digital scrapbook: draggable photos, stickers, and hand-made letters",
      "Next.js, TypeScript and plain CSS, with no animation libraries",
    ],
    color: "#efe4d2",
    sign: { src: "/images/projects/this-website-sign.png", alt: "This Website sign" },
    peek: { src: "/images/projects/pinterest.png", alt: "Pinterest inspiration page", caption: "the inspo" },
    sticker: "/images/projects/calico.png",
  },
];
