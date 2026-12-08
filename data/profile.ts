import type { IconName } from '@/components/Icon';

// All hero content lives here. Replace with your real info later.
export const profile = {
  firstName: 'Aren',
  name: 'Carl Allen Alcano',
  role: 'Information Technology',
  bio: 'Information Technology student at St. Vincent College of Cabuyao with a background in Computer Systems Servicing (NC II), interested in web development, application development, computer networking, and digital technology.',
  cvUrl: '/cv.pdf', // put your file in /public/cv.pdf
  photo: '/profile.jpg', // your picture for the hero card, in /public/profile.jpg
  github: 'https://github.com/Arenski01?tab=repositories',
  facebook: 'https://www.facebook.com/carlallen.alcano',
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  "subtitle": "A little about my background and my interests in the world of technology.",
  "text": "I am an Information Technology student at St. Vincent College of Cabuyao with a TESDA Computer Systems Servicing (CSS) NC II certification. Interested in application development, artificial intelligence, web development, and creating innovative digital solutions with a focus on user experience. Eager to apply technical knowledge, strengthen problem-solving skills, and gain hands-on experience through an internship/OJT opportunity."
};

export const education: { school: string; detail: string; icon: IconName; tone: 'purple' | 'cyan' }[] = [
  {
    "school": "St. Vincent College of Cabuyao",
    "detail": "Information Technology · 2024 - Present",
    "icon": "cap",
    "tone": "purple"
  },
  {
    "school": "Mamatid, Cabuyao, Laguna",
    "detail": "Private Community School",
    "icon": "pin",
    "tone": "cyan"
  }
];

export const interests: { label: string; icon: IconName }[] = [
  {
    "label": "Software Development",
    "icon": "code"
  },
  {
    "label": "Web Development",
    "icon": "code"
  },
  {
    "label": "Mobile Development",
    "icon": "phone"
  },
  {
    "label": "Artificial Intelligence",
    "icon": "bot"
  },
  {
    "label": "UI/UX Design",
    "icon": "palette"
  },
  {
    "label": "Database Management",
    "icon": "database"
  },
  {
    "label": "Information Technology",
    "icon": "chip"
  }
];

export const skillsIntro = "A collection of languages, frameworks, tools, and fields that I have learned and use.";

export const skillFilters: string[] = [
  "All",
  "Programming",
  "Frontend",
  "Mobile",
  "Backend",
  "Database",
  "Tools",
  "AI"
];

export const skills: { name: string; category: string }[] = [
  {
    "name": "JavaScript",
    "category": "Programming"
  },
  {
    "name": "TypeScript",
    "category": "Programming"
  },
  {
    "name": "PHP",
    "category": "Programming"
  },
  {
    "name": "Python",
    "category": "Programming"
  },
  {
    "name": "Dart",
    "category": "Programming"
  },
  {
    "name": "HTML",
    "category": "Frontend"
  },
  {
    "name": "CSS",
    "category": "Frontend"
  },
  {
    "name": "Tailwind CSS",
    "category": "Frontend"
  },
  {
    "name": "React",
    "category": "Frontend"
  },
  {
    "name": "Next.js",
    "category": "Frontend"
  },
  {
    "name": "Flutter",
    "category": "Mobile"
  },
  {
    "name": "Node.js",
    "category": "Backend"
  },
  {
    "name": "Express",
    "category": "Backend"
  },
  {
    "name": "MySQL",
    "category": "Database"
  },
  {
    "name": "Supabase",
    "category": "Database"
  },
  {
    "name": "Firebase",
    "category": "Database"
  },
  {
    "name": "Git",
    "category": "Tools"
  },
  {
    "name": "GitHub",
    "category": "Tools"
  },
  {
    "name": "VS Code",
    "category": "Tools"
  },
  {
    "name": "Figma",
    "category": "Tools"
  },
  {
    "name": "XAMPP",
    "category": "Tools"
  },
  {
    "name": "Wokwi",
    "category": "Tools"
  },
  {
    "name": "Artificial Intelligence Basic",
    "category": "AI"
  },
  {
    "name": "Prompt Engineering",
    "category": "AI"
  }
];

export const projectsIntro = "Some of the projects I have built.";

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string; // put the file in /public/projects/
  repo: string; // link for the View Code button
  gallery?: string[]; // extra screenshots on the detail page
};

export const projects: Project[] = [
  {
    "slug": "dental-clinic",
    "title": "Dental Clinic",
    "category": "Web Based",
    "description": "Web Based appointment and patient record management system for J Calumpit Dental Clinic.",
    "tech": [
      "API",
      "Database",
      "Authentication"
    ],
    "image": "/projects/dental-clinic.jpg",
    "gallery": [
      "/projects/dental-clinic-login.jpg",
      "/projects/dental-clinic-dev.jpg"
    ],
    "repo": "https://github.com/Arenski01/jcalumpit-dental-clinic-first-sem"
  }
];

export const certificatesIntro = "Learning certificates I have completed from various platforms and institutions.";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image: string; // file in /public/certificates/
  description: string;
  skills: string[];
};

export const certificates: Certificate[] = [
  {
    "id": "css-nc-ii",
    "title": "Computer Systems Servicing NC II",
    "issuer": "TESDA",
    "year": "2024",
    "image": "/certificates/css-nc-ii.jpg",
    "description": "Completed the 160-hour Joint Delivery Voucher Program (JDVP) in Computer Systems Servicing NC II, covering installing and configuring computer systems, setting up computer networks and servers, and maintaining and repairing computer systems and networks.",
    "skills": [
      "Computer Systems",
      "Computer Networks",
      "Computer Servers"
    ]
  },
  {
    "id": "vgd-nc-iii",
    "title": "Visual Graphic Design NC III",
    "issuer": "TESDA",
    "year": "2024",
    "image": "/certificates/vgd-nc-iii.jpg",
    "description": "Completed the 160-hour Joint Delivery Voucher Program (JDVP) in Visual Graphic Design NC III, covering logo, print media, user experience, user interface, product packaging, and booth and window display design.",
    "skills": [
      "Graphic Design",
      "UI/UX Design"
    ]
  },
  {
    "id": "national-certificate-ii",
    "title": "National Certificate II",
    "issuer": "TESDA",
    "year": "2024",
    "image": "/certificates/national-certificate-ii.jpg",
    "description": "National Certificate II in Computer Systems Servicing, awarded by TESDA after completing the competency requirements. Issued May 19, 2024 and valid until May 18, 2029.",
    "skills": [
      "Computer Systems Servicing"
    ]
  }
];

export const contactIntro = "Have a project, a question, or want to collaborate? Feel free to reach out.";

export const contact = {
  "email": "alcanocarlallen23@gmail.com",
  "githubHandle": "@Arenski01",
  "facebookName": "Carl Allen Alcano"
};
