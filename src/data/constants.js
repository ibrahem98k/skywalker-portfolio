export const PERSONAL_INFO = {
  name: 'Ibrahem Khalil',
  tagline: 'Engineering secure, scalable, and immersive digital experiences.',
  bio: 'I am a Full Stack Developer and Cybersecurity Engineer dedicated to crafting secure, high-performance digital solutions. By bridging the gap between robust backend architecture and seamless frontend experiences, I build systems that are as resilient as they are intuitive.',
  roles: [
    'Full Stack Developer',
    'Cybersecurity Engineer',
    'Software Engineer',
    'Game Developer',
  ],
}

export const SKILLS = [
  { name: 'React',       devicon: 'devicon-react-original'   },
  { name: 'JavaScript',  devicon: 'devicon-javascript-plain' },
  { name: 'TypeScript',  devicon: 'devicon-typescript-plain' },
  { name: 'Python',      devicon: 'devicon-python-plain'     },
  { name: 'Node.js',     devicon: 'devicon-nodejs-plain'     },
  { name: 'PostgreSQL',  devicon: 'devicon-postgresql-plain' },
  { name: 'MongoDB',     devicon: 'devicon-mongodb-plain'    },
  { name: 'Docker',      devicon: 'devicon-docker-plain'     },
  { name: 'Linux',       devicon: 'devicon-linux-plain'      },
  { name: 'Git',         devicon: 'devicon-git-plain'        },
  { name: 'Unity',       devicon: 'devicon-unity-original'   },
  { name: 'C#',          devicon: 'devicon-csharp-plain'     },
]

export const PROJECTS = [
  {
    id:          'project-01',
    number:      '01',
    title:       'Aegis Platform',
    subtitle:    'Full Stack Web Application',
    description: 'A secure, full-stack platform built for scale. Replace this with your actual project details, live link, and screenshots when ready.',
    tags:        ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    href:        '/projects/project-01',
    accent:      'red',
    role:        'Full Stack Developer',
    year:        '2024',
    image:       null,
    liveUrl:     null,
    githubUrl:   'https://github.com/ibrahem98k',
    fullDescription: 'Aegis is a production-grade full-stack platform engineered from the ground up with security as a first-class concern. The architecture separates authentication, business logic, and data layers cleanly — each boundary enforced at both the API and database level. Role-based access control is granular enough to support multi-tenant usage without shared-state leakage between accounts. The frontend is a React SPA with an optimistic UI that keeps latency imperceptible even on slower connections.',
    features: [
      'JWT authentication with refresh-token rotation and revocation',
      'Row-level RBAC enforced at the PostgreSQL policy layer',
      'Containerised microservices with Docker Compose orchestration',
      'Real-time notifications via WebSocket with reconnect logic',
      'CI/CD pipeline with automated integration tests on every PR',
    ],
  },
  {
    id:          'project-02',
    number:      '02',
    title:       'Cipher Suite',
    subtitle:    'Cybersecurity Tooling',
    description: 'A collection of offensive and defensive security utilities. Engineered for reliability in adversarial environments.',
    tags:        ['Python', 'Linux', 'Docker', 'Bash'],
    href:        '/projects/project-02',
    accent:      'gold',
    role:        'Security Engineer',
    year:        '2024',
    image:       null,
    liveUrl:     null,
    githubUrl:   'https://github.com/ibrahem98k',
    fullDescription: 'Cipher Suite is a modular security toolkit designed for red-team engagements and defensive auditing. Every module is self-contained — you pull only what the engagement requires. The tooling prioritises operational security: no plaintext credentials on disk, encrypted inter-process communication, and minimal forensic footprint. The scanning engine is async-first, capable of processing hundreds of targets concurrently without saturating the network.',
    features: [
      'Async network scanner with configurable concurrency and rate limiting',
      'Custom exploit module framework with sandboxed execution',
      'Encrypted C2 channel over TLS with certificate pinning',
      'Automated vulnerability reporter with CVSS scoring',
      'Dockerised deployment for clean, reproducible lab environments',
    ],
  },
  {
    id:          'project-03',
    number:      '03',
    title:       'Nexus Engine',
    subtitle:    'Game Development',
    description: 'An immersive 3D experience with custom rendering systems. Every frame intentional, every system purpose-built.',
    tags:        ['Unity', 'C#', 'HLSL', 'Blender'],
    href:        '/projects/project-03',
    accent:      'red',
    role:        'Game Developer',
    year:        '2023',
    image:       null,
    liveUrl:     null,
    githubUrl:   'https://github.com/ibrahem98k',
    fullDescription: 'Nexus Engine is a bespoke 3D game built on Unity with a heavy focus on rendering fidelity and systems architecture. The rendering pipeline uses custom HLSL shaders for physically-based lighting, volumetric fog, and screen-space reflections. AI behaviour is authored using a custom behaviour-tree framework layered over Unity\'s NavMesh, giving NPCs reactive, believable movement without scripted rails. Every asset was modelled and rigged in Blender to tight poly budgets.',
    features: [
      'Custom PBR shader pipeline with HLSL and SRP Batcher support',
      'Behaviour-tree AI framework for non-player characters',
      'Procedural dungeon generator with seeded, reproducible layouts',
      'Dynamic LOD system for open-world terrain streaming',
      'Cross-platform build pipeline targeting PC and WebGL',
    ],
  },
  {
    id:          'project-04',
    number:      '04',
    title:       'Orbital API',
    subtitle:    'Backend Engineering',
    description: 'A distributed backend architecture designed for high-throughput workloads. Resilient by design, observable by default.',
    tags:        ['TypeScript', 'MongoDB', 'Redis', 'Docker'],
    href:        '/projects/project-04',
    accent:      'gold',
    role:        'Backend Engineer',
    year:        '2024',
    image:       null,
    liveUrl:     null,
    githubUrl:   'https://github.com/ibrahem98k',
    fullDescription: 'Orbital is a distributed API platform built for workloads where latency and throughput cannot be negotiated away. The data layer uses MongoDB with compound indexes tuned for the actual query patterns — no ORM abstractions blurring that picture. Redis sits in front for sub-millisecond cache hits and handles the distributed rate-limiting logic. The job queue is backed by BullMQ with dead-letter queues and exponential back-off, so no work is silently dropped under load.',
    features: [
      'Redis-backed distributed rate limiting with per-user and per-IP tiers',
      'BullMQ job queue with DLQ, retries, and exponential back-off',
      'MongoDB aggregation pipelines optimised with explain-plan analysis',
      'OpenAPI 3.1 spec auto-generated from route definitions',
      'Prometheus metrics endpoint with pre-built Grafana dashboards',
    ],
  },
]

export const SKILL_CATEGORIES = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React',      devicon: 'devicon-react-original'    },
      { name: 'JavaScript', devicon: 'devicon-javascript-plain'  },
      { name: 'TypeScript', devicon: 'devicon-typescript-plain'  },
      { name: 'HTML5',      devicon: 'devicon-html5-plain'       },
      { name: 'CSS3',       devicon: 'devicon-css3-plain'        },
      { name: 'Tailwind',   devicon: 'devicon-tailwindcss-plain' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js',    devicon: 'devicon-nodejs-plain'      },
      { name: 'Python',     devicon: 'devicon-python-plain'      },
      { name: 'PostgreSQL', devicon: 'devicon-postgresql-plain'  },
      { name: 'MongoDB',    devicon: 'devicon-mongodb-plain'     },
      { name: 'Redis',      devicon: 'devicon-redis-plain'       },
      { name: 'Docker',     devicon: 'devicon-docker-plain'      },
    ],
  },
  {
    label: 'Security',
    skills: [
      { name: 'Linux',      devicon: 'devicon-linux-plain'       },
      { name: 'Python',     devicon: 'devicon-python-plain'      },
      { name: 'Bash',       devicon: 'devicon-bash-plain'        },
      { name: 'Docker',     devicon: 'devicon-docker-plain'      },
      { name: 'Git',        devicon: 'devicon-git-plain'         },
    ],
  },
  {
    label: 'Game Dev',
    skills: [
      { name: 'Unity',      devicon: 'devicon-unity-original'    },
      { name: 'C#',         devicon: 'devicon-csharp-plain'      },
      { name: 'Blender',    devicon: 'devicon-blender-original'  },
    ],
  },
]

export const CONTACT = {
  email:    'ibrahemkhalil123123@gmail.com',
  github:   'https://github.com/ibrahem98k',
  linkedin: 'https://linkedin.com/in/ibrahemkhalil', // update with your actual LinkedIn slug
}

export const NAV_LINKS = [
  { label: 'About',    href: '/#about'    },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills',   href: '/#skills'   },
  { label: 'Contact',  href: '/#contact'  },
]
