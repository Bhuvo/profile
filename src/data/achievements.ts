import type { AchievementEntry, HighlightMetric } from '../types';

export const achievementEntries: AchievementEntry[] = [
  {
    id: 'ach-young-environmentalist',
    title: 'Young Environmentalist Award',
    organization: 'Lions Club of Central Madras',
    dateOrPeriod: '2 October 2015',
    category: 'Award',
    summary: 'Awarded the Young Environmentalist Award by Lions Club of Central Madras.'
  },
  {
    id: 'ach-nss-camp',
    title: 'NSS Special Camp Certificate',
    dateOrPeriod: '26 September 2015',
    category: 'Certificate',
    summary: 'Awarded the NSS Special Camp Certificate for active participation.'
  },
  {
    id: 'ach-hdca',
    title: 'Honours Diploma in Computer Application',
    dateOrPeriod: '21 August 2019',
    category: 'Diploma',
    summary: 'Completed Honours Diploma in Computer Application.'
  },
  {
    id: 'ach-attendance',
    title: 'Attendance Recognition',
    dateOrPeriod: '2018–2019',
    category: 'Merit',
    summary: 'Appreciated for merit associated with 98% attendance during 2018–2019.'
  },
  {
    id: 'ach-bbs-first-prize',
    title: 'First Prize — Intercollegiate Non-Technical BBS Competition',
    organization: 'Dr. M.G.R. University',
    dateOrPeriod: '9 October 2019',
    category: 'Competition',
    summary:
      'Secured First Prize in the Intercollegiate Non-Technical BBS Competition at Dr. M.G.R. University.'
  }
];

export const journeyHighlights: HighlightMetric[] = [
  {
    id: 'metric-btech',
    label: 'B.Tech Percentage (CSE)',
    value: 90,
    suffix: '%',
    context: 'Dr. M.G.R. Educational & Research Institute (2021)'
  },
  {
    id: 'metric-12th',
    label: '12th Standard Score',
    value: 84,
    suffix: '%',
    context: 'Sri R.K.M. Sarada Vidyalaya (2017)'
  },
  {
    id: 'metric-10th',
    label: '10th Standard Score',
    value: 94,
    suffix: '%',
    context: 'Sri R.K.M. Sarada Vidyalaya (2015)'
  },
  {
    id: 'metric-achievements',
    label: 'Documented Achievements',
    value: achievementEntries.length,
    suffix: '',
    context: 'Verified awards, certificates & honours entries'
  }
];
