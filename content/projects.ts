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
    technologies: ["Python", "Simulation", "Unity", "C#"],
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
            text: "I then used this logic in C# to animate the boxes. The hardest part was actually animating the boxes and figuring out how Unity worked. It took me a long time to finish this project, since a recursive algorithm executes instantaneously in memory, while simulations like these require 3D physics so you could actually follow the moves.",
          },
          {
            type: "image",
            src: "/projects/tower-of-hanoi/unity-editor.png",
            alt: "Working on project in Unity Editor",
          },
        ],
      },
      {
        heading: "Why?",
        content: [
          {
            type: "paragraph",
            text: "We needed a simple way to present this problem during the Maths en Jeans convention in Paris, so I thought that a Unity simulation would be a fun and interactive way to illustrate our work. During this presentation, we explained how we found the minimum number of moves for this problem and the simulation was useful for that.",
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
    slug: "projectile-simulation",
    title: "Projectile Simulation",
    subtitle: "Physics & energy graphs",
    description:
      "Interactive projectile motion simulator in TypeScript and Next.js with real-time energy plots.",
    technologies: ["Next.js", "Simulation", "TypeScript"],
    year: "2026",
    featured: true,
    status: "Completed",
    image: "/projects/images/projectile-motion.png",

    sections: [
      {
        heading: "Simulation",
        custom: "projectile-simulation",
      },
      {
        heading: "How?",
        content: [
          {
            type: "paragraph",
            text: "I kept the physics in pure TypeScript and then asked Claude to make the repetitive canvas rendering code. I then added some graphs using the values that I got from the simulation.",
          },

          {
            type: "paragraph",
            text: "The initial state is created this way (plus calculates vx and vy):",
          },
          {
            type: "code",
            language: "ts",
            code: `export function createState(p: Params): State {
              return {
                t: 0,
                x: 0,
                y: p.height,
                vx: p.speed * Math.cos(rad(p.angle)),
                vy: p.speed * Math.sin(rad(p.angle)),
                landed: false,
              };
            }`,
          },
          {
            type: "paragraph",
            text: "Each step updates velocity from gravity and quadratic drag first, moves position with that new velocity:",
          },
          {
            type: "code",
            language: "ts",
            code: `const vx = s.vx + ax * dt;
const vy = s.vy + ay * dt;
const x = s.x + vx * dt;
const y = s.y + vy * dt;`,
          },
          {
            type: "paragraph",
            text: "To then calculate the Kinetic and Potential Energy for the graph, I used this:",
          },
          {
            type: "code",
            language: "ts",
            code: `const ke = 0.5 * speed * speed;
const pe = p.gravity * s.y;`,
          },
        ],
      },
      {
        heading: "What I learned?",
        content: [
          {
            type: "paragraph",
            text: "I wanted to apply the physics formulas learned in class in a clean Next.js simulation. We saw how we could do it in Python in class, so I was easily able to use that knowledge and apply it  in TypeScript.",
          },
        ],
      },
    ],
    links: [
      {
        label: "Physics source code",
        url: "https://github.com/devgueny/portfolio/blob/main/components/projects/projectile-simulation/lib/physics/projectile.ts",
      },
    ],
  },

  {
    slug: "movie-tracker-app",
    title: "Movie Tracker App",
    subtitle: "An extremely customizable clock app",
    description:
      "A web app to track and discover movies and TV Shows with a clean and modern interface.",
    technologies: ["Next.js", "Design", "TypeScript"],
    year: "2025",
    featured: true,
    status: "In progress",
    image: "/projects/images/movie-tracker.png",

    sections: [
      {
        heading: "The idea",
        content: [
          {
            type: "paragraph",
            text: "I noticed that I was constantly writing down the name of movies and TV shows I enjoyed. This is why I decided to create my own movie tracking app that could present these movies or shows in a nice way but also add them to lists, add notes, see the cast, similar movies, and much more!",
          },
          {
            type: "image",
            src: "/projects/movies/movie-overview.png",
            alt: "Movie Overview Page",
          },
        ],
      },
      {
        heading: "The process",
        content: [
          {
            type: "paragraph",
            text: "I used Next.js as the framework, Tailwind CSS for styling, Shadcn for the components library, and Firebase by Google for the database.",
          },
          {
            type: "paragraph",
            text: "The metadata for the media comes from the TMDB and OMDb API (including things like poster images, cast, where to watch it, similar movies), and I then made a cool interface for it. You can log in with an account and save the movies into lists, mark them as watched and leave a review for youself.",
          },
          {
            type: "paragraph",
            text: "The hardest part was designing the interface. I put a lot of thought on the user experience and how to make it aesthetic.",
          },
        ],
      },
      {
        heading: "What I learned",
        content: [
          {
            type: "paragraph",
            text: "This project improved my web design skills, especially how to design an interface that stays clean, but also backend logic with APIs, databases, and account creation.",
          },
        ],
      },
    ],

    links: [
      {
        label: "Source code",
        url: "https://github.com/devgueny/movies-database",
      },
    ],
  },
  {
    slug: "clock-app",
    title: "Clock Web App",
    subtitle: "An extremely customizable clock app",
    description:
      "A distraction-free, customizable clock and exam timer web app built to replace classroom timers, with features such as cross-tab synced notes and shareable configurations.",
    technologies: ["Next.js", "Design", "TypeScript"],
    year: "2025",
    featured: true,
    status: "Completed",
    image: "/projects/images/clock-app.png",

    sections: [
      {
        heading: "The idea",
        content: [
          {
            type: "paragraph",
            text: "I noticed that my teachers were often using websites to display the time during an exam, but these websites almost always had ads and distracting elements. This is why I decided to create my own clock web app that could show the time or a timer.",
          },
          {
            type: "paragraph",
            text: "Even though it may seem like a simple project, I kept adding features for fun. What started as a bare-bones project ended up having more than 6000 lines of TypeScript code.",
          },
        ],
      },
      {
        heading: "The process",
        content: [
          {
            type: "paragraph",
            text: "I used Next.js as the framework, Tailwind CSS for styling, Shadcn for the components library, Dexie for the database and Framer Motion for the animations.",
          },
          {
            type: "paragraph",
            text: "I added features such as notes under the clock that syncs between all open tabs (so that teachers could add messages during exams), appearance settings (clock positioning, colors, fonts, background images...), link sharing (so  you chould share your appearance configuration with a link).",
          },
          {
            type: "paragraph",
            text: "The hardest part was figuring out how to persist all of these settings and parameters. I discovered Dexie, which allowed me to learn about state management. In the same way, the notes feature that syncs between tabs taught me about broadcasting channels.",
          },
        ],
      },
      {
        heading: "What I learned",
        content: [
          {
            type: "paragraph",
            text: "This simple project improved my web design skills, taught me state management, and designing an interface that stays clean. It was my first true web project.",
          },
        ],
      },
    ],

    links: [
      {
        label: "Live website",
        url: "https://clock-cuboost.vercel.app",
      },
      {
        label: "Source code",
        url: "https://github.com/devgueny/clock",
      },
    ],
  },

  // {
  //   slug: "raspberry-pi",
  //   title: "Raspberry Pi Project",
  //   subtitle: "Exploring embedded systems",
  //   description: "A personal project exploring hardware and software.",
  //   technologies: ["Python", "Raspberry Pi", "Linux"],
  //   year: "2026",
  //   featured: true,
  //   status: "In progress",

  //   sections: [
  //     {
  //       heading: "Why?",
  //       content: [
  //         {
  //           type: "paragraph",
  //           text: "We needed a simple way to present this problem during the Math en Jeans convention in Paris.",
  //         },
  //         {
  //           type: "image",
  //           src: "/projects/tower-of-hanoi/maths-en-jeans-presentation.jpg",
  //           alt: "Presentation",
  //         },
  //         {
  //           type: "paragraph",
  //           text: "The goal is to create a compact and versatile computing platform.",
  //         },
  //       ],
  //     },
  //     {
  //       heading: "Implementation",
  //       content: [
  //         {
  //           type: "paragraph",
  //           text: "The software is written in Python.",
  //         },
  //         {
  //           type: "code",
  //           language: "python",
  //           code: `print("Hello, world!")`,
  //         },
  //         {
  //           type: "list",
  //           items: [
  //             "Configure the Raspberry Pi",
  //             "Install the required dependencies",
  //             "Develop the application",
  //           ],
  //         },
  //       ],
  //     },
  //   ],
  // },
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
