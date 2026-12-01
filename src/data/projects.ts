import type { AcademicProject, PortfolioProject, ProfessionalProject } from '../types';

/**
 * Professional C# / .NET project entries.
 * Add verified details and set `isConfigured: true` to promote them to the primary showcase.
 * Incomplete entries remain hidden from public display until verified details are provided.
 */
export const professionalProjects: ProfessionalProject[] = [
  {
    id: 'prof-dotnet-template',
    slug: 'professional-dotnet-solution',
    code: 'PRO-01',
    title: '',
    companyOrClient: null,
    category: 'C# / .NET Software Engineering',
    businessProblem: '',
    technicalSolution: '',
    technologies: ['C#', '.NET'],
    architecture: [],
    responsibilities: [],
    keyFeatures: [],
    achievements: [],
    screenshots: [],
    githubUrl: null,
    liveDemoUrl: null,
    isConfigured: false,
    kind: 'professional'
  }
];

export const academicProjects: AcademicProject[] = [
  {
    id: 'project-airline-reservation',
    slug: 'online-airline-ticket-reservation',
    code: 'PROJECT 01',
    title: 'Online Airline Ticket Reservation',
    category: 'Web Application Development',
    description:
      'An online airline ticket reservation application developed as a mini project to demonstrate web development and database integration concepts.',
    problemStatement:
      'Demonstrate how web interfaces and relational databases work together to capture passenger bookings, organize flight reservation details, and maintain structured records reliably.',
    solution:
      'Designed and implemented a browser-based reservation workflow connecting HTML, CSS, and JavaScript frontend views with PHP server-side processing and a MySQL relational database.',
    technologies: ['HTML', 'CSS', 'PHP', 'MySQL', 'JavaScript'],
    keyFeatures: [
      'Structured web interface for browsing flight reservation options and booking details',
      'Client-side form handling and validation powered by JavaScript',
      'Server-side request processing implemented in PHP',
      'Relational MySQL database storage for reservation and passenger records'
    ],
    architectureNotes: [
      'Presentation layer built with semantic HTML, CSS styling, and JavaScript form interaction',
      'Server-side PHP layer handling form submissions and query orchestration',
      'MySQL relational database persisting structured ticket reservation records'
    ],
    workflowSteps: [
      {
        id: 'airline-step-1',
        label: 'Web Interface',
        detail: 'HTML, CSS & JavaScript booking form'
      },
      {
        id: 'airline-step-2',
        label: 'Request Handling',
        detail: 'PHP server-side validation & processing'
      },
      {
        id: 'airline-step-3',
        label: 'Database Query',
        detail: 'MySQL relational read / write operations'
      },
      {
        id: 'airline-step-4',
        label: 'Reservation Record',
        detail: 'Confirmed booking entry stored in MySQL'
      }
    ],
    screenshots: [],
    githubUrl: null,
    liveDemoUrl: null,
    kind: 'academic'
  },
  {
    id: 'project-message-acknowledgement',
    slug: 'message-acknowledgement',
    code: 'PROJECT 02',
    title: 'Message Acknowledgement',
    category: 'Web Application / Final Year Project',
    description:
      'A web application developed to facilitate message acknowledgement and feedback between students and teachers.',
    problemStatement:
      'Campus communication between students and teachers often lacks structured visibility into whether important messages were read, responded to within time limits, or followed up with feedback.',
    solution:
      'Built a full-stack React.js, Node.js, and MongoDB application that tracks message submissions, timed reply selections, response percentages, repeated message status, two-way teacher feedback, and email notifications.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Visual Studio Code'],
    keyFeatures: [
      'Students can submit messages with an option to reply.',
      'Senders can respond by selecting a reply option within a specified time.',
      'Response percentages and results can be viewed through sender messages.',
      'Repeated messages are displayed with clear status visibility.',
      'Teachers can submit feedback.',
      'Teachers can respond to feedback.',
      'Email notifications support the feedback process.'
    ],
    architectureNotes: [
      'React.js component UI for student messaging, sender analytics, and teacher feedback views',
      'Node.js backend service managing timed reply rules, response percentages, and email notifications',
      'MongoDB document collections storing messages, acknowledgement statuses, and feedback threads'
    ],
    workflowSteps: [
      {
        id: 'msg-step-1',
        label: 'Student / Sender',
        detail: 'Initiates communication with reply option'
      },
      {
        id: 'msg-step-2',
        label: 'Message Submission',
        detail: 'Persisted in MongoDB via Node.js'
      },
      {
        id: 'msg-step-3',
        label: 'Recipient Response',
        detail: 'Reply option selected within time window'
      },
      {
        id: 'msg-step-4',
        label: 'Acknowledgement Tracking',
        detail: 'Response percentages & repeated status visibility'
      },
      {
        id: 'msg-step-5',
        label: 'Feedback',
        detail: 'Teachers submit and respond to feedback'
      },
      {
        id: 'msg-step-6',
        label: 'Email Notification',
        detail: 'Automated notification supporting feedback flow'
      }
    ],
    screenshots: [],
    githubUrl: null,
    liveDemoUrl: null,
    kind: 'academic'
  }
];

export function isProfessionalProjectComplete(project: ProfessionalProject): boolean {
  return (
    project.isConfigured &&
    project.title.trim().length > 0 &&
    project.businessProblem.trim().length > 0 &&
    project.technicalSolution.trim().length > 0 &&
    project.technologies.length > 0 &&
    project.keyFeatures.length > 0
  );
}

export function getConfirmedProfessionalProjects(): ProfessionalProject[] {
  return professionalProjects.filter(isProfessionalProjectComplete);
}

export function getAllVisibleProjects(): PortfolioProject[] {
  return [...getConfirmedProfessionalProjects(), ...academicProjects];
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return getAllVisibleProjects().find((project) => project.slug === slug);
}
