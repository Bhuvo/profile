import type { EducationEntry } from '../types';

export const educationEntries: EducationEntry[] = [
  {
    id: 'edu-btech',
    code: 'EDUCATION 01',
    degreeOrQualification: 'B.Tech — Computer Science and Engineering',
    institution: 'Dr. M.G.R. Educational & Research Institute',
    year: '2021',
    percentage: 90,
    percentageDisplay: '90%',
    isPrimary: true
  },
  {
    id: 'edu-12th',
    code: 'EDUCATION 02',
    degreeOrQualification: '12th Standard',
    institution: 'Sri R.K.M. Sarada Vidyalaya Girls Higher Secondary School',
    year: '2017',
    percentage: 84,
    percentageDisplay: '84%'
  },
  {
    id: 'edu-10th',
    code: 'EDUCATION 03',
    degreeOrQualification: '10th Standard',
    institution: 'Sri R.K.M. Sarada Vidyalaya Girls Higher Secondary School',
    year: '2015',
    percentage: 94,
    percentageDisplay: '94%'
  }
];
