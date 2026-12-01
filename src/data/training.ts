import type { SeminarEntry, TrainingEntry } from '../types';

export const trainingEntries: TrainingEntry[] = [
  {
    id: 'train-redhat-rh124',
    title: 'Red Hat Official Course',
    type: 'Certification Course',
    date: '30 March 2019',
    organizationOrLocation: 'Red Hat Training',
    courseCode: 'RH124',
    status: 'Completed',
    description: 'Completed Red Hat System Administration I (RH124) official course curriculum.'
  },
  {
    id: 'train-bsnl-visit',
    title: 'BSNL Industrial Visit',
    type: 'Industrial Visit',
    date: '31 July 2019',
    organizationOrLocation: 'Maraimalai Nagar',
    description: 'Industrial exposure visit to BSNL facility at Maraimalai Nagar.'
  },
  {
    id: 'train-iot-dlk',
    title: 'IoT In-Plant Training',
    type: 'In-Plant Training',
    date: '30 September 2019',
    organizationOrLocation: 'DLK',
    description: 'Completed In-Plant Training focused on Internet of Things (IoT) concepts at DLK.'
  },
  {
    id: 'train-redhat-rh134',
    title: 'Red Hat Official Course',
    type: 'Certification Course',
    date: '19 October 2019',
    organizationOrLocation: 'Red Hat Training',
    courseCode: 'RH134',
    status: 'Completed',
    description: 'Completed Red Hat System Administration II (RH134) official course curriculum.'
  }
];

export const seminarEntries: SeminarEntry[] = [
  {
    id: 'sem-ullas',
    title: 'ULLAS Workshop',
    organizerOrVenue: 'Self-Enrichment Workshop',
    category: 'Workshop',
    highlights: ['Igniting Dreams', 'Planning', 'Articulation']
  },
  {
    id: 'sem-green-energy',
    title: 'Green Energy',
    organizerOrVenue: 'Dr. M.G.R. University',
    category: 'Conference Lecture',
    highlights: ['Conference lecture attended at Dr. M.G.R. University']
  },
  {
    id: 'sem-android',
    title: 'Android Workshop',
    organizerOrVenue: 'DLK, Vadapalani',
    category: 'Technical Workshop',
    highlights: ['Hands-on mobile development workshop at DLK, Vadapalani']
  }
];
