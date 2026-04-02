// This file contains sample appointment data used for seeding the DB.
// Remove or modify these entries as needed, or set USE_SAMPLE_DATA=false to disable.

export const SAMPLE_APPOINTMENTS = [
  {
    _id: 'sample-1',
    name: 'Alicia Carter',
    email: 'alicia.carter@example.com',
    date: '2026-05-06',
    time: '10:00',
    description: 'Initial consultation for the Q3 product launch strategy.',
  },
  {
    _id: 'sample-2',
    name: 'Daniel Wong',
    email: 'daniel.wong@example.co',
    date: '2026-05-07',
    time: '11:30',
    description: 'Review of in-progress codebase refactoring and deployment process.',
  },
  {
    _id: 'sample-3',
    name: 'Vanessa Reed',
    email: 'vanessa.reed@businessmail.com',
    date: '2026-05-08',
    time: '14:00',
    description: 'Design team stand-up and branding style guide finalization.',
  },
  {
    _id: 'sample-4',
    name: 'Marcus Lee',
    email: 'marcus.lee@techstartup.com',
    date: '2026-05-09',
    time: '09:00',
    description: 'Sprint planning and roadmap alignment meeting.',
  },
  {
    _id: 'sample-5',
    name: 'Priya Nair',
    email: 'priya.nair@consulting.io',
    date: '2026-05-10',
    time: '16:00',
    description: 'Client support session for onboarding new partners.',
  },
];

// Seed toggle: Set to false in production or when you want no auto-seed behavior.
export const SEED_SAMPLE_APPOINTMENTS = true;
