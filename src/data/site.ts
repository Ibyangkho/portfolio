export type SiteConfig = {
  name: string;
  location: string;
  tagline: string;
  description: string;
  avatarUrl?: string;
  verified: boolean;
  facebookUrl?: string;
  email: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  calendlyUrl?: string;
  blogUrl?: string;
};

export const site: SiteConfig = {
  name: "Ivy B. Tabada",
  location: "Butuan City, Philippines",
  tagline: "Web Developer | UX/UI Designer",
  description:
    "Portfolio of Ivy B. Tabada, a BSIT graduate focused on web development, UI/UX design, and responsive digital experiences.",
  avatarUrl: "/ivy.jpg",
  verified: true,
  facebookUrl: "",
  email: "ivytabada123@gmail.com",
  linkedin: "https://www.linkedin.com/in/ivy-tabada-20917932a/",
  github: "https://github.com/Ibyangkho?tab=repositories",
  instagram: "",
  calendlyUrl: "",
  blogUrl: "",
};

export const pageContent = {
  homeTitle: `${site.name} | ${site.tagline}`,
  projectsDescription: "Recent work and side projects.",
  certificationsDescription: "Professional certifications.",
  techStackDescription: "Technologies I work with.",
};

export const heroBadges: { label: string; href: string; subtitle?: string }[] = [];

export const about = `I am a fresh graduate with a Bachelor of Science in Information Technology (BSIT), specializing in Web Development and UI/UX Design. I am passionate about creating responsive, user-friendly, and visually appealing websites and applications that provide seamless digital experiences.

I have knowledge and hands-on experience in front-end web development, interface design, wireframing, and responsive design principles. I enjoy transforming ideas into functional and engaging digital products while focusing on usability, accessibility, and clean design.

I also have experience exploring modern development tools and technologies such as React Native and Flutter for mobile applications, while continuously improving my skills in web development, UI/UX design, and emerging technologies.

As a fresh graduate, I am eager to apply my technical skills, creativity, and willingness to learn in a professional environment where I can grow as a Web Developer and UI/UX Designer.`;

export const techStack = {
  frontend: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  backend: ["Node.js", "Python", "PostgreSQL", "MongoDB"],
  devops: ["GitHub Actions"],
  modeling: [
    "Texture Editing",
    "Unity Game Engine",
    "Wireframing",
    "Prototyping",
    "User Flow Design",
    "UML Diagrams",
    "System Design",
  ],
};

export const projects = [
  {
    name: "Nutribud 2.0",
    description: "List of nutritious food options and nutrition-focused content.",
    url: "https://github.com/Ibyangkho/nutribud-2.0",
    domain: "github.com",
  },
  {
    name: "Web-based Interactive Room Planner and Cost Estimator",
    description:
      "A localized room-planning platform that helps homeowners explore furniture and fixture layouts with cost estimates.",
    url: "https://3droom-planner.vercel.app/",
    domain: "vercel.app",
  },
];

export const certifications: {
  name: string;
  issuer: string;
  href: string;
  year?: string;
}[] = [
  {
    name: "Introduction to HTML",
    issuer: "Sololearn",
    href: "/certificates/introduction-to-html.png",
  },
  {
    name: "Introduction to CSS",
    issuer: "Sololearn",
    href: "/certificates/introduction-to-css.jpg",
  },
  {
    name: "Introduction to JavaScript",
    issuer: "Sololearn",
    href: "/certificates/introduction-to-javascript.jpg",
  },
  {
    name: "Introduction to SQL",
    issuer: "Sololearn",
    href: "/certificates/introduction-to-sql.jpg",
  },
];

export const galleryImages: {
  src: string;
  alt: string;
}[] = [
  {
    src: "/gallery/esports-event.png",
    alt: "Esports event and coding competition setup",
  },
  {
    src: "/gallery/workspace-ai.png",
    alt: "Development workspace with multiple screens",
  },
  {
    src: "/gallery/it-certification.png",
    alt: "IT certification themed technology portrait",
  },
  {
    src: "/gallery/capstone-presentation.jpg",
    alt: "Capstone presentation with project panel",
  },
  {
    src: "/gallery/runtime-error-photo.jpg",
    alt: "Screenshot showing the gallery runtime error in the browser",
  },
];

export const memberships = [
  {
    name: "ENCHILD - Japan",
    href: "https://enchild.org/",
  },
];

export const experience = [
  {
    role: "BSIT Fresh Graduate",
    company: "Academic Projects and Training",
    year: "2026",
  },
  {
    role: "Web Development Projects",
    company: "Frontend and Full-stack Practice",
    year: "2025",
  },
  {
    role: "UI/UX Design Work",
    company: "Wireframing and Prototyping",
    year: "2024",
  },
];

export const recommendations: {
  quote: string;
  author: string;
  title: string;
}[] = [];
