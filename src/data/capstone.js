export const capstoneProject = {
  number: '01',
  title: 'FurEver Paw Care',
  badge: 'Featured Capstone Project',
  category: 'Web & Mobile Application',
  subtitle:
    'A Web and Mobile-Based Veterinary Clinic Management System with Pet Monitoring, Real-Time Telemedicine, and SMS Integration.',
  description:
    'An academic capstone platform designed to modernize veterinary clinic operations and pet care through centralized digital records, streamlined appointments, continuous pet monitoring, real-time telemedicine consultations, and automated SMS notifications.',
  role: 'Lead UI Developer, with contributions to shared development tasks',
  technologies: ['React', 'React Native', 'Expo', 'UI/UX Design'],
  features: [
    'Pet and Owner Management',
    'Digital Veterinary Patient Records',
    'Appointment Scheduling',
    'Pet Monitoring',
    'Real-Time Telemedicine',
    'SMS Integration',
  ],
  links: {
    website: 'https://fur-ever-paw-care.vercel.app/',
    adminDashboard: 'https://fur-ever-paw-care.vercel.app/admin/dashboard',
  },
}

export const researchPaper = {
  documentType: 'Academic Capstone Research',
  title:
    'A Web and Mobile-Based Veterinary Clinic Management System with Pet Monitoring, Real-Time Telemedicine, and SMS Integration',
  associatedSystem: 'FurEver Paw Care',
  // Add co-authors in official paper order once confirmed.
  authors: [
    {
      name: 'Alexis Kate N. Pensona',
      role: 'Lead UI Developer',
      highlight: true,
    },
  ],
  details: [
    {
      label: 'Program',
      value: 'BS in Information Technology',
    },
    {
      label: 'Institution',
      value: 'University of Science and Technology of Southern Philippines',
    },
    {
      label: 'My Role',
      value: 'Lead UI Developer, with contributions to shared development tasks',
    },
    {
      label: 'Platform Scope',
      value: 'Web & Mobile Application (with Admin Dashboard)',
    },
  ],
  // Optional verified metadata (set to string/array when available):
  academicYear: null,
  adviser: null,
  publicationNote: null,
  // Replace null with the official abstract text from the capstone paper.
  abstract: null,
  keywords: [
    'Veterinary Clinic Management',
    'Pet Monitoring',
    'Real-Time Telemedicine',
    'SMS Integration',
    'Web and Mobile System',
  ],
  // Add direct links to the actual research paper copy / archive (supports one or multiple):
  // Example: [{ label: 'Read Full Paper', url: 'https://...', source: 'Repository / Publisher' }]
  externalLinks: [],
  // Place the PDF in public/papers/ and set its public path here, e.g.:
  // pdfPath: '/papers/furever-paw-care-research.pdf',
  pdfPath: null,
  pdfFileName: 'FurEver-Paw-Care-Capstone-Research.pdf',
}
