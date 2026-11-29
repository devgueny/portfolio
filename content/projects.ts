export type ProjectBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "video";
      src: string;
      caption?: string;
    }
  | {
      type: "code";
      language: string;
      code: string;
    }
  | {
      type: "list";
      items: string[];
    }
  | {
      type: "quote";
      text: string;
      author?: string;
    };

export type ProjectSection = {
  heading: string;
  content?: ProjectBlock[];
  custom?: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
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
    technologies: ["Python", "Simulation", "Unity"],
    year: "2024",
    featured: true,
    status: "Completed",
    image: "/projects/images/tower-of-hanoi.png",

    sections: [
      {
        heading: "Simulation",
        custom: "tower-of-hanoi-simulation",
      },
      {
        heading: "How?",
        content: [
          {
            type: "paragraph",
            text: "I followed the same logic found in this simple Python code:",
          },
          {
            type: "code",
            language: "Python",
            code: `def TowerOfHanoi(n , source, destination, auxiliary):
    if n==1:
        print ("Move disk 1 from source",source,"to destination",destination)
        return
    TowerOfHanoi(n-1, source, auxiliary, destination)
    print ("Move disk",n,"from source",source,"to destination",destination)
    TowerOfHanoi(n-1, auxiliary, destination, source)
        
# Driver code
n = 3
TowerOfHanoi(n,'A','B','C') 
# A, C, B are the name of rods
`,
          },
          {
            type: "paragraph",
            text: "I then used this logic in C# to animate the boxes. The hardest part was actually animating the boxes and figuring out how Unity worked. I don't have a lot of experience with it, so it took me a long time to finish this project.",
          },
        ],
      },
      {
        heading: "Why?",
        content: [
          {
            type: "paragraph",
            text: "We needed a simple way to present this problem during the Math en Jeans convention in Paris, so I thought that a Unity simulation would be a fun and interactive way to illustrate our work.",
          },
          {
            type: "image",
            src: "/projects/tower-of-hanoi/maths-en-jeans-presentation.jpg",
            alt: "Presentation",
          },
        ],
      },
    ],

    links: [
      {
        label: "Source code",
        url: "https://github.com/devgueny/box-algorithm-unity",
      },
    ],
  },

  {
    slug: "raspberry-pi",
    title: "Raspberry Pi Project",
    subtitle: "Exploring embedded systems",
    description: "A personal project exploring hardware and software.",
    technologies: ["Python", "Raspberry Pi", "Linux"],
    year: "2026",
    featured: true,
    status: "In progress",

    sections: [
      {
        heading: "Why?",
        content: [
          {
            type: "paragraph",
            text: "We needed a simple way to present this problem during the Math en Jeans convention in Paris.",
          },
          {
            type: "image",
            src: "/projects/tower-of-hanoi/maths-en-jeans-presentation.jpg",
            alt: "Presentation",
          },
          {
            type: "paragraph",
            text: "The goal is to create a compact and versatile computing platform.",
          },
        ],
      },
      {
        heading: "Implementation",
        content: [
          {
            type: "paragraph",
            text: "The software is written in Python.",
          },
          {
            type: "code",
            language: "python",
            code: `print("Hello, world!")`,
          },
          {
            type: "list",
            items: [
              "Configure the Raspberry Pi",
              "Install the required dependencies",
              "Develop the application",
            ],
          },
        ],
      },
    ],
  },
];

// {
//         heading: "The idea",
//         body: "Describe the original idea and the question you wanted to answer.",
//       },
//       {
//         heading: "The process",
//         body: "Explain your methodology, the tools you used, and the challenges you encountered.",
//       },
//       {
//         heading: "What I learned",
//         body: "Describe the results, what worked, what didn't, and what you would improve.",
//       },
//       {
//         heading: "What I learned",
//         body: "Describe the results, what worked, what didn't, and what you would improve.",
//       },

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
