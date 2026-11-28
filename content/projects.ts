export type ProjectSection = {
  heading: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  technologies: string[];
  year: string;
  featured: boolean;
  status: "Completed" | "In progress" | "Experimental";
  image?: string;
  sections: ProjectSection[];
  links?: {
    label: string;
    url: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "example-project",
    title: "Example project",
    subtitle: "A short description of what you built.",
    description:
      "A longer introduction to the project. Explain what interested you, what you wanted to investigate, and what you set out to build.",
    category: "Engineering",
    technologies: ["Python", "Mathematics", "Simulation"],
    year: "2026",
    featured: true,
    status: "Experimental",
    image: undefined,

    sections: [
      {
        heading: "The idea",
        body: "Describe the original idea and the question you wanted to answer.",
      },
      {
        heading: "The process",
        body: "Explain your methodology, the tools you used, and the challenges you encountered.",
      },
      {
        heading: "What I learned",
        body: "Describe the results, what worked, what didn't, and what you would improve.",
      },
    ],

    links: [
      {
        label: "Source code",
        url: "https://github.com/",
      },
    ],
  },
];

// Utility functions

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}
