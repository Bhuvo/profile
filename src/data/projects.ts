export type AppFilterCategory =
  | 'All Apps'
  | 'Food & Delivery'
  | 'Healthcare'
  | 'Social'
  | 'Fintech'
  | 'Productivity';

export interface MobileScreenPreview {
  id: string;
  screenName: string;
  headerTitle: string;
  headerSubtitle: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  cards: {
    title: string;
    subtitle: string;
    badge: string;
  }[];
  ctaLabel: string;
  screenshotImage?: string;
}

export interface MobileAppProject {
  id: string;
  code: string;
  title: string;
  category: Exclude<AppFilterCategory, 'All Apps'>;
  shortDescription: string;
  overview: string;
  features: string[];
  technologies: string[];
  iconType: 'food' | 'health' | 'social' | 'fintech' | 'jobs' | 'ai';
  accentFrom: string;
  accentTo: string;
  screens: MobileScreenPreview[];
  githubUrl: string | null;
  playStoreUrl: string | null;
  appStoreUrl: string | null;
  isDemoShowcase: true;
}

export const mobileProjects: MobileAppProject[] = [
  {
    id: 'food-delivery-app',
    code: 'APP 01',
    title: 'Food Delivery Application',
    category: 'Food & Delivery',
    shortDescription:
      'A modern food ordering and delivery experience allowing users to explore restaurants, browse menus, place orders, and track delivery progress.',
    overview:
      'Illustrative Flutter showcase demonstrating multi-screen ordering flows, cart state management, and real-time delivery status UI.',
    features: [
      'Restaurant discovery',
      'Food categories',
      'Shopping cart',
      'Order management',
      'Delivery tracking'
    ],
    technologies: ['Flutter', 'Dart', 'REST API', 'Firebase'],
    iconType: 'food',
    accentFrom: '#8B5CF6',
    accentTo: '#38BDF8',
    githubUrl: null,
    playStoreUrl: null,
    appStoreUrl: null,
    isDemoShowcase: true,
    screens: [
      {
        id: 'food-discover',
        screenName: 'Discover',
        headerTitle: 'Explore Kitchens',
        headerSubtitle: 'Curated local menus',
        primaryMetricLabel: 'Nearby Spots',
        primaryMetricValue: '24 Open',
        cards: [
          { title: 'Artisan Bowl Co.', subtitle: '20–25 min · Healthy', badge: '4.8' },
          { title: 'Spice Route Bistro', subtitle: '25–30 min · South Indian', badge: '4.9' }
        ],
        ctaLabel: 'Browse Menu'
      },
      {
        id: 'food-cart',
        screenName: 'Cart',
        headerTitle: 'Your Order Bag',
        headerSubtitle: '2 items ready for checkout',
        primaryMetricLabel: 'Order Total',
        primaryMetricValue: '$24.50',
        cards: [
          { title: 'Signature Grain Bowl', subtitle: 'Qty 1 · Extra Avocado', badge: '$14.50' },
          { title: 'Cold Brew Tonic', subtitle: 'Qty 1 · Chilled', badge: '$10.00' }
        ],
        ctaLabel: 'Place Order'
      },
      {
        id: 'food-tracking',
        screenName: 'Track',
        headerTitle: 'Live Delivery',
        headerSubtitle: 'Partner en route',
        primaryMetricLabel: 'Estimated Arrival',
        primaryMetricValue: '12 mins',
        cards: [
          { title: 'Order Prepared', subtitle: 'Packed & sealed at kitchen', badge: 'Done' },
          { title: 'On the Way', subtitle: '1.4 km from destination', badge: 'Active' }
        ],
        ctaLabel: 'Contact Rider'
      }
    ]
  },
  {
    id: 'healthcare-management-app',
    code: 'APP 02',
    title: 'Healthcare Management Application',
    category: 'Healthcare',
    shortDescription:
      'A healthcare application designed to simplify appointment management and provide convenient access to healthcare services.',
    overview:
      'Illustrative mobile health showcase focused on clean appointment booking, doctor profiles, patient records, and timely reminders.',
    features: [
      'Appointment booking',
      'Patient profiles',
      'Doctor information',
      'Notifications',
      'Appointment history'
    ],
    technologies: ['Flutter', 'Dart', 'REST API', 'Firebase'],
    iconType: 'health',
    accentFrom: '#38BDF8',
    accentTo: '#8B5CF6',
    githubUrl: null,
    playStoreUrl: null,
    appStoreUrl: null,
    isDemoShowcase: true,
    screens: [
      {
        id: 'health-doctors',
        screenName: 'Doctors',
        headerTitle: 'Find Specialists',
        headerSubtitle: 'Book verified consultations',
        primaryMetricLabel: 'Available Today',
        primaryMetricValue: '14 Slots',
        cards: [
          { title: 'Dr. Maya Nair', subtitle: 'Cardiology · 10:30 AM', badge: 'Open' },
          { title: 'Dr. Arun Rao', subtitle: 'General Medicine · 02:15 PM', badge: 'Open' }
        ],
        ctaLabel: 'Book Appointment'
      },
      {
        id: 'health-profile',
        screenName: 'Profile',
        headerTitle: 'Patient Summary',
        headerSubtitle: 'Vitals & visit history',
        primaryMetricLabel: 'Upcoming Visit',
        primaryMetricValue: 'Tomorrow',
        cards: [
          { title: 'Annual Wellness Check', subtitle: 'Confirmed · Clinic B', badge: '10:30' },
          { title: 'Lab Report Ready', subtitle: 'PDF summary available', badge: 'New' }
        ],
        ctaLabel: 'View Records'
      },
      {
        id: 'health-alerts',
        screenName: 'Alerts',
        headerTitle: 'Care Reminders',
        headerSubtitle: 'Push notification timeline',
        primaryMetricLabel: 'Active Alerts',
        primaryMetricValue: '03 Today',
        cards: [
          { title: 'Pre-Visit Checklist', subtitle: '2 hours before appointment', badge: 'Alert' },
          { title: 'Follow-Up Scheduled', subtitle: 'Next week · Telehealth', badge: 'Synced' }
        ],
        ctaLabel: 'Manage Alerts'
      }
    ]
  },
  {
    id: 'social-networking-app',
    code: 'APP 03',
    title: 'Social Networking Application',
    category: 'Social',
    shortDescription:
      'A modern social platform focused on connecting users and enabling interactive content sharing.',
    overview:
      'Illustrative community mobile app built around Firebase authentication, rich media feeds, creator profiles, and real-time interactions.',
    features: [
      'User authentication',
      'User profiles',
      'Content feeds',
      'Media sharing',
      'Real-time interactions'
    ],
    technologies: ['Flutter', 'Dart', 'Firebase'],
    iconType: 'social',
    accentFrom: '#A78BFA',
    accentTo: '#38BDF8',
    githubUrl: null,
    playStoreUrl: null,
    appStoreUrl: null,
    isDemoShowcase: true,
    screens: [
      {
        id: 'social-feed',
        screenName: 'Feed',
        headerTitle: 'Creator Stream',
        headerSubtitle: 'Real-time community posts',
        primaryMetricLabel: 'Live Channels',
        primaryMetricValue: '08 Active',
        cards: [
          { title: 'Flutter UI Challenge', subtitle: 'Shared 4m ago · 42 likes', badge: 'Live' },
          { title: 'Dark Mode Kit v2', subtitle: 'Shared 18m ago · 19 replies', badge: 'Hot' }
        ],
        ctaLabel: 'Create Post'
      },
      {
        id: 'social-profile',
        screenName: 'Profile',
        headerTitle: 'Creator Space',
        headerSubtitle: 'Media & saved collections',
        primaryMetricLabel: 'Shared Shots',
        primaryMetricValue: '36 Posts',
        cards: [
          { title: 'Design Systems', subtitle: '12 visual case studies', badge: 'Public' },
          { title: 'Mobile Motion', subtitle: '8 micro-interaction clips', badge: 'Pinned' }
        ],
        ctaLabel: 'Edit Profile'
      },
      {
        id: 'social-activity',
        screenName: 'Activity',
        headerTitle: 'Interactions',
        headerSubtitle: 'Instant Firebase updates',
        primaryMetricLabel: 'Unread',
        primaryMetricValue: '05 Alerts',
        cards: [
          { title: 'New Comment Thread', subtitle: 'Discussing hero animations', badge: 'Now' },
          { title: 'Collection Saved', subtitle: 'Added to Mobile Inspiration', badge: '2m' }
        ],
        ctaLabel: 'Open Inbox'
      }
    ]
  },
  {
    id: 'finance-expense-tracker',
    code: 'APP 04',
    title: 'Finance & Expense Tracker',
    category: 'Fintech',
    shortDescription:
      'A personal finance application designed to help users track transactions, manage expenses, and understand their spending patterns.',
    overview:
      'Illustrative fintech mobile showcase combining local SQLite persistence with category analytics, visual charts, and monthly summaries.',
    features: [
      'Transaction history',
      'Expense categories',
      'Financial summaries',
      'Charts and analytics',
      'Monthly reports'
    ],
    technologies: ['Flutter', 'Dart', 'SQLite', 'REST API'],
    iconType: 'fintech',
    accentFrom: '#38BDF8',
    accentTo: '#A78BFA',
    githubUrl: null,
    playStoreUrl: null,
    appStoreUrl: null,
    isDemoShowcase: true,
    screens: [
      {
        id: 'fintech-overview',
        screenName: 'Summary',
        headerTitle: 'Monthly Balance',
        headerSubtitle: 'Offline-first SQLite ledger',
        primaryMetricLabel: 'Monthly Spend',
        primaryMetricValue: '$1,420',
        cards: [
          { title: 'Housing & Utilities', subtitle: '48% of monthly budget', badge: '$680' },
          { title: 'Dining & Groceries', subtitle: '24% of monthly budget', badge: '$340' }
        ],
        ctaLabel: 'Add Expense'
      },
      {
        id: 'fintech-history',
        screenName: 'Ledger',
        headerTitle: 'Transactions',
        headerSubtitle: 'Categorized spending log',
        primaryMetricLabel: 'Entries',
        primaryMetricValue: '42 Items',
        cards: [
          { title: 'Cloud Hosting Bill', subtitle: 'Subscriptions · Today', badge: '-$18.00' },
          { title: 'Metro Commute Pass', subtitle: 'Transport · Yesterday', badge: '-$12.50' }
        ],
        ctaLabel: 'Filter Ledger'
      },
      {
        id: 'fintech-reports',
        screenName: 'Reports',
        headerTitle: 'Spending Trends',
        headerSubtitle: 'Monthly visual breakdown',
        primaryMetricLabel: 'Savings Rate',
        primaryMetricValue: '28%',
        cards: [
          { title: 'Category Comparison', subtitle: 'Down 6% vs prior month', badge: '-6%' },
          { title: 'Export Statement', subtitle: 'Clean monthly summary', badge: 'CSV' }
        ],
        ctaLabel: 'Export Report'
      }
    ]
  },
  {
    id: 'job-search-app',
    code: 'APP 05',
    title: 'Job Search Application',
    category: 'Productivity',
    shortDescription:
      'A career platform that helps job seekers discover opportunities and manage their applications.',
    overview:
      'Illustrative mobile career showcase pairing Flutter with a FastAPI search backend and Firebase user profiles for end-to-end application tracking.',
    features: [
      'Job discovery',
      'Search and filtering',
      'Saved jobs',
      'Application tracking',
      'User profiles'
    ],
    technologies: ['Flutter', 'Dart', 'FastAPI', 'Firebase'],
    iconType: 'jobs',
    accentFrom: '#8B5CF6',
    accentTo: '#38BDF8',
    githubUrl: null,
    playStoreUrl: null,
    appStoreUrl: null,
    isDemoShowcase: true,
    screens: [
      {
        id: 'jobs-discover',
        screenName: 'Discover',
        headerTitle: 'Role Feed',
        headerSubtitle: 'Filter by stack & location',
        primaryMetricLabel: 'Matching Roles',
        primaryMetricValue: '18 Open',
        cards: [
          { title: 'Flutter Engineer', subtitle: 'Remote · Full-Time', badge: 'Saved' },
          { title: 'Mobile UI Developer', subtitle: 'Hybrid · Cross-Platform', badge: 'New' }
        ],
        ctaLabel: 'Filter Roles'
      },
      {
        id: 'jobs-tracker',
        screenName: 'Tracker',
        headerTitle: 'Applications',
        headerSubtitle: 'Pipeline stage visibility',
        primaryMetricLabel: 'In Progress',
        primaryMetricValue: '04 Active',
        cards: [
          { title: 'Mobile Product Studio', subtitle: 'Technical Interview Stage', badge: 'Stage 2' },
          { title: 'Fintech App Team', subtitle: 'Application Submitted', badge: 'Sent' }
        ],
        ctaLabel: 'Update Status'
      },
      {
        id: 'jobs-profile',
        screenName: 'Profile',
        headerTitle: 'Candidate Card',
        headerSubtitle: 'Skills & resume quick-apply',
        primaryMetricLabel: 'Profile Ready',
        primaryMetricValue: 'Synced',
        cards: [
          { title: 'Flutter & Dart Stack', subtitle: 'BLoC · Riverpod · Firebase', badge: 'Ready' },
          { title: 'Portfolio Links', subtitle: 'GitHub & Resume attached', badge: 'Active' }
        ],
        ctaLabel: 'Edit Profile'
      }
    ]
  },
  {
    id: 'ai-productivity-app',
    code: 'APP 06',
    title: 'AI-Powered Productivity Application',
    category: 'Productivity',
    shortDescription:
      'A productivity application integrating AI-assisted functionality to help users organize tasks and improve workflow efficiency.',
    overview:
      'Illustrative AI mobile companion combining Flutter UI with a Python + OpenAI API backend for smart task prioritization and daily planning.',
    features: [
      'Task management',
      'Smart suggestions',
      'AI assistant interface',
      'Productivity dashboard',
      'Notifications'
    ],
    technologies: ['Flutter', 'Dart', 'Python', 'OpenAI API'],
    iconType: 'ai',
    accentFrom: '#A78BFA',
    accentTo: '#38BDF8',
    githubUrl: null,
    playStoreUrl: null,
    appStoreUrl: null,
    isDemoShowcase: true,
    screens: [
      {
        id: 'ai-dashboard',
        screenName: 'Focus',
        headerTitle: 'Daily Planner',
        headerSubtitle: 'Prioritized workflow blocks',
        primaryMetricLabel: 'Tasks Today',
        primaryMetricValue: '05 Blocks',
        cards: [
          { title: 'Ship Release Candidate', subtitle: 'Deep work · 09:30 AM', badge: 'High' },
          { title: 'API Integration Review', subtitle: 'Team sync · 02:00 PM', badge: 'Next' }
        ],
        ctaLabel: 'Start Focus'
      },
      {
        id: 'ai-assistant',
        screenName: 'Assistant',
        headerTitle: 'Smart Copilot',
        headerSubtitle: 'Python + OpenAI suggestions',
        primaryMetricLabel: 'Suggestions',
        primaryMetricValue: '03 Ready',
        cards: [
          { title: 'Break Down Sprint Goal', subtitle: 'Auto-grouped into 3 subtasks', badge: 'AI' },
          { title: 'Reschedule Low Priority', subtitle: 'Free up 45 min afternoon slot', badge: 'Tip' }
        ],
        ctaLabel: 'Apply Plan'
      },
      {
        id: 'ai-alerts',
        screenName: 'Insights',
        headerTitle: 'Focus Reminders',
        headerSubtitle: 'Smart notification cadence',
        primaryMetricLabel: 'Completion',
        primaryMetricValue: '4 / 5',
        cards: [
          { title: 'Morning Standup Brief', subtitle: 'Delivered at 09:00 AM', badge: 'Sent' },
          { title: 'Evening Wrap-Up', subtitle: 'Summary scheduled 06:00 PM', badge: 'Queued' }
        ],
        ctaLabel: 'Configure'
      }
    ]
  }
];
