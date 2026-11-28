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
    slug: "tower-of-hanoi",
    title: "Tower of Hanoi",
    subtitle: "3D simulation in Unity for the Tower of Hanoi problem",
    description:
      "An interactive 3D simulation in Unity to visualize the solving of the Tower of Hanoi problem as part of a Maths en Jeans project.",
    category: "Engineering",
    technologies: ["Python", "Simulation", "Unity"],
    year: "2024",
    featured: true,
    status: "Completed",
    image: "/projects/images/tower-of-hanoi.png",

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
