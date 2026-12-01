import type { SkillCategory, SkillItem } from '../types';
import { getConfirmedProfessionalProjects } from './projects';

const baseSkillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core languages used across software engineering, scripting, and data querying.',
    items: [
      {
        id: 'csharp',
        name: 'C#',
        category: 'programming',
        description: 'Object-oriented language for building structured .NET applications and business logic.',
        iconKey: 'csharp'
      },
      {
        id: 'c-lang',
        name: 'C',
        category: 'programming',
        description: 'Foundational systems programming, memory concepts, and algorithmic problem solving.',
        iconKey: 'c'
      },
      {
        id: 'java',
        name: 'Java',
        category: 'programming',
        description: 'Cross-platform object-oriented programming and software design fundamentals.',
        iconKey: 'java'
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        category: 'programming',
        description: 'Interactive client-side behavior and full-stack web application scripting.',
        iconKey: 'javascript'
      },
      {
        id: 'sql',
        name: 'SQL',
        category: 'programming',
        description: 'Relational querying, schema design, and structured data manipulation.',
        iconKey: 'sql'
      }
    ]
  },
  {
    id: 'dotnet',
    title: '.NET & Software Development',
    subtitle: 'Application engineering within the Microsoft .NET ecosystem.',
    items: [
      {
        id: 'dotnet-dev',
        name: '.NET Development',
        category: 'dotnet',
        description: 'Building maintainable software systems with .NET tooling, libraries, and runtime.',
        iconKey: 'dotnet'
      },
      {
        id: 'csharp-app-dev',
        name: 'C# Application Development',
        category: 'dotnet',
        description: 'Designing modular application layers, workflows, and reliable software components.',
        iconKey: 'app'
      }
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Clean, responsive interfaces for web applications.',
    items: [
      {
        id: 'html',
        name: 'HTML',
        category: 'frontend',
        description: 'Semantic web document markup and accessible interface structure.',
        iconKey: 'html'
      },
      {
        id: 'css',
        name: 'CSS',
        category: 'frontend',
        description: 'Responsive styling, layout composition, and visual polish.',
        iconKey: 'css'
      },
      {
        id: 'js-frontend',
        name: 'JavaScript',
        category: 'frontend',
        description: 'Dynamic browser interactions, validation, and asynchronous UI updates.',
        iconKey: 'javascript'
      },
      {
        id: 'reactjs',
        name: 'React.js',
        category: 'frontend',
        description: 'Component-driven UI engineering for modern single-page web applications.',
        iconKey: 'react'
      }
    ]
  },
  {
    id: 'backend-database',
    title: 'Backend & Database',
    subtitle: 'Server-side logic and persistent relational & document data stores.',
    items: [
      {
        id: 'php',
        name: 'PHP',
        category: 'backend-database',
        description: 'Server-side web application scripting and database-backed workflows.',
        iconKey: 'php'
      },
      {
        id: 'mysql',
        name: 'MySQL',
        category: 'backend-database',
        description: 'Relational database storage, tables, and transactional queries.',
        iconKey: 'mysql'
      },
      {
        id: 'sql-db',
        name: 'SQL',
        category: 'backend-database',
        description: 'Structured query authoring for reliable retrieval and record management.',
        iconKey: 'sql'
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        category: 'backend-database',
        description: 'JavaScript server runtime powering backend APIs and notification workflows.',
        iconKey: 'nodejs'
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        category: 'backend-database',
        description: 'Document-oriented database for flexible application records and feedback tracking.',
        iconKey: 'mongodb'
      }
    ]
  },
  {
    id: 'tools',
    title: 'Tools & Development Environment',
    subtitle: 'Confirmed IDEs and source control tooling.',
    items: [
      {
        id: 'visual-studio',
        name: 'Visual Studio',
        category: 'tools',
        description: 'Primary integrated development environment for C# and .NET engineering.',
        iconKey: 'visualstudio'
      },
      {
        id: 'vscode',
        name: 'Visual Studio Code',
        category: 'tools',
        description: 'Lightweight code editor used across React.js, Node.js, and web projects.',
        iconKey: 'vscode'
      },
      {
        id: 'git',
        name: 'Git',
        category: 'tools',
        description: 'Distributed version control for structured branching and code history.',
        iconKey: 'git'
      },
      {
        id: 'github',
        name: 'GitHub',
        category: 'tools',
        description: 'Collaborative source hosting, repository management, and code review.',
        iconKey: 'github'
      }
    ]
  }
];

const optionalDotNetTechnologies: SkillItem[] = [
  {
    id: 'aspnet',
    name: 'ASP.NET',
    category: 'dotnet',
    description: 'Web application framework confirmed through professional .NET project delivery.',
    iconKey: 'dotnet',
    requiresProjectConfirmation: true
  },
  {
    id: 'aspnet-core',
    name: 'ASP.NET Core',
    category: 'dotnet',
    description: 'Cross-platform web and API framework confirmed in professional projects.',
    iconKey: 'dotnet',
    requiresProjectConfirmation: true
  },
  {
    id: 'entity-framework',
    name: 'Entity Framework',
    category: 'dotnet',
    description: 'Object-relational mapper confirmed in professional .NET data layers.',
    iconKey: 'sql',
    requiresProjectConfirmation: true
  },
  {
    id: 'linq',
    name: 'LINQ',
    category: 'dotnet',
    description: 'Language Integrated Query confirmed in professional C# project implementations.',
    iconKey: 'csharp',
    requiresProjectConfirmation: true
  },
  {
    id: 'web-api',
    name: 'Web API',
    category: 'dotnet',
    description: 'RESTful HTTP services confirmed in professional .NET project entries.',
    iconKey: 'api',
    requiresProjectConfirmation: true
  }
];

/**
 * Specialized .NET stack items (ASP.NET, ASP.NET Core, Entity Framework, LINQ, Web API)
 * are surfaced only when confirmed in configured professional project data.
 */
export function getSkillCategories(): SkillCategory[] {
  const confirmedTechs = new Set(
    getConfirmedProfessionalProjects()
      .flatMap((project) => project.technologies)
      .map((t) => t.trim().toLowerCase())
  );

  const confirmedOptionalDotNet = optionalDotNetTechnologies.filter((item) =>
    confirmedTechs.has(item.name.toLowerCase())
  );

  return baseSkillCategories.map((category) => {
    if (category.id !== 'dotnet') {
      return category;
    }
    return {
      ...category,
      items: [...category.items, ...confirmedOptionalDotNet]
    };
  });
}
