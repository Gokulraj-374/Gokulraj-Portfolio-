import {
  mobile,
  backend,
  web,
  javascript,
  //   typescript,
  html,
  css,
  reactjs,
  //   redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  //   figma,
  //   docker,
  lifesky,
  foodshare,
  campusfinder,
  //   threejs,
  //   nextjs,
  //   express,
  java,
  //   jwt,


  python,
  sql,
  seyone,
} from "../assets";

export const navLinks = [
  {
    id: "home",
    title: "Home",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Developer",
    icon: web,
  },
  {
    title: "Backend Developer",
    icon: mobile,
  },
  {
    title: "Programmer",
    icon: backend,
  },
  // {
  //   title: "Creator",
  //   icon: creator,
  // },
];

const technologies = [
  {
    name: "React JS",
    icon: reactjs,
    position: [0, 0, 0],
  },
  //   {
  //     name: "Next JS",
  //     icon: nextjs,
  //     position: [2, 0, 0],
  //   },
  //   {
  //     name: "Express JS",
  //     icon: express,
  //   },
  {
    name: "JavaScript",
    icon: javascript,
  },
  //   {
  //     name: "TypeScript",
  //     icon: typescript,
  //   },
  //   {
  //     name: "Redux Toolkit",
  //     icon: redux,
  //   },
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
  // {
  //   name: "Three JS",
  //   icon: threejs,
  // },
  {
    name: "git",
    icon: git,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "SQL",
    icon: sql,
  },
  //   {
  //     name: "JWT",
  //     icon: jwt,
  //   },
  // {
  //   name: "NextAuth",
  //   icon: nextauth,
  // },
  // {
  //   name: "figma",
  //   icon: figma,
  // },
  // {
  //   name: "docker",
  //   icon: docker,
  // },
];

const projects = [
  {
    name: "Seyone Medical Coding Academy",
    description: "Developed and deployed a professional website for Seyone Medical Coding Academy based on client requirements, handling full-stack design, development, and Google hosting. Implemented responsive UI, course management sections, registration, and chatbot integration to enhance user experience and online presence.",
    features: [
      "Designed and developed a responsive, professional website tailored to client specifications.",
      "Integrated course management and student registration features.",
      "Implemented a chatbot to improve user engagement and support."
    ],
    tags: [
      {
        name: "FullStack",
        color: "blue-text-gradient",
      },
      {
        name: "GoogleHosting",
        color: "green-text-gradient",
      },
      {
        name: "ResponsiveUI",
        color: "pink-text-gradient",
      },
    ],
    image: seyone,
    source_code_link: "https://seyone.in/",
    live_link: "https://seyone.in/",
  },
  {
    name: "Lifesky",
    description:
      "Built an interactive “LifeSky – My Story Journal” using HTML, CSS, and JavaScript, allowing users to write, manage, search, and download their personal stories in a clean, modern interface.",
    features: [
      "Users can create a room and invite others to join the room using a unique room code.",
      "Users can draw on the whiteboard and the changes will be reflected in real-time to all the users in the room.",
    ],
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
    ],
    image: lifesky,
    source_code_link: "https://github.com/gokulrajv247/InkSync",
    live_link: "https://gokulraj374.neocities.org/Booksky/lifesky/intex",
  },
  {
    name: "FoodShare India",
    description:
      "Developed FoodShare India, an AI-powered web application using YouWare to connect food donors with nearby people in need.",
    features: [
      "The platform enables easy listing and requesting of surplus food to reduce waste and fight hunger.",
      "Built entirely through AI-based no-code 'vibe coding' with auto-generated UI, backend, and database.",
      "Demonstrates the use of AI for rapid, scalable, and socially impactful web application development.",
    ],
    tags: [
      {
        name: "youWare",
        color: "blue-text-gradient",
      },
      {
        name: "Vibecoding",
        color: "green-text-gradient",
      },
    ],
    image: foodshare,
    source_code_link: "https://youware.app/project/56scpfxpcz",
    live_link: "https://youware.app/project/56scpfxpcz?invite_code=BC3N3RWU4D",
  },
  {
    name: "Campus Finder System",
    description:
      "Developed an AI-powered Lost & Found web portal using Zapier automation and no-code/low-code tools. Enabled students to report, track, and recover lost items through automated forms and smart matching.",
    features: [
      "Implemented email notifications, secure database management, gallery view, and an admin dashboard.",
      "Integrated intelligent workflows to streamline communication and improve recovery time and user experience.",
    ],
    tags: [
      {
        name: "ZapierAutomation",
        color: "blue-text-gradient",
      },
      {
        name: "NoCode",
        color: "green-text-gradient",
      },
      {
        name: "LowCode",
        color: "pink-text-gradient",
      },
    ],
    image: campusfinder,
    source_code_link: "https://campus-finder-portal.zapier.app",
    live_link: "https://campus-finder-portal.zapier.app",
  },
];

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Gokulraj-374",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/gokulraj-v-9404a632a",
  },
];

// const experiences = [
//   {
//     title: "React.js Developer",
//     company_name: "Starbucks",
//     icon: starbucks,
//     iconBg: "#383E56",
//     date: "March 2020 - April 2021",
//     points: [
//       "Developing and maintaining web applications using React.js and other related technologies.",
//       "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
//       "Implementing responsive design and ensuring cross-browser compatibility.",
//       "Participating in code reviews and providing constructive feedback to other developers.",
//     ],
//   },
//   {
//     title: "React Native Developer",
//     company_name: "Tesla",
//     icon: tesla,
//     iconBg: "#E6DEDD",
//     date: "Jan 2021 - Feb 2022",
//     points: [
//       "Developing and maintaining web applications using React.js and other related technologies.",
//       "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
//       "Implementing responsive design and ensuring cross-browser compatibility.",
//       "Participating in code reviews and providing constructive feedback to other developers.",
//     ],
//   },
//   {
//     title: "Web Developer",
//     company_name: "Shopify",
//     icon: shopify,
//     iconBg: "#383E56",
//     date: "Jan 2022 - Jan 2023",
//     points: [
//       "Developing and maintaining web applications using React.js and other related technologies.",
//       "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
//       "Implementing responsive design and ensuring cross-browser compatibility.",
//       "Participating in code reviews and providing constructive feedback to other developers.",
//     ],
//   },
//   {
//     title: "Full stack Developer",
//     company_name: "Meta",
//     icon: meta,
//     iconBg: "#E6DEDD",
//     date: "Jan 2023 - Present",
//     points: [
//       "Developing and maintaining web applications using React.js and other related technologies.",
//       "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
//       "Implementing responsive design and ensuring cross-browser compatibility.",
//       "Participating in code reviews and providing constructive feedback to other developers.",
//     ],
//   },
// ];

// const testimonials = [
//   {
//     testimonial:
//       "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
//     name: "Sara Lee",
//     designation: "CFO",
//     company: "Acme Co",
//     image: "https://randomuser.me/api/portraits/women/4.jpg",
//   },
//   {
//     testimonial:
//       "I've never met a web developer who truly cares about their clients' success like Rick does.",
//     name: "Chris Brown",
//     designation: "COO",
//     company: "DEF Corp",
//     image: "https://randomuser.me/api/portraits/men/5.jpg",
//   },
//   {
//     testimonial:
//       "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
//     name: "Lisa Wang",
//     designation: "CTO",
//     company: "456 Enterprises",
//     image: "https://randomuser.me/api/portraits/women/6.jpg",
//   },
// ];

export {
  services,
  technologies,
  //  experiences,
  //  testimonials,
  projects,
  socialLinks,
};
