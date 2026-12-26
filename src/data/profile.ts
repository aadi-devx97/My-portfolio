export interface ProfileData {
  name: string;
  headline: string;
  tagline: string;
  aboutStory: string[];
  aiNote: string;
  japanese: {
    line: string;
    translation: string;
    note: string;
  };
  resumeUrl: string;
  resumeFileName: string;
  pythonTools: {
    label: string;
    url: string;
  };
}

export const profile: ProfileData = {
  name: 'Aadi Jain',
  headline: 'From database to interface.',
  tagline:
    'Full-stack developer and BBA student, looking for a software internship.',
  aboutStory: [
    'I am a self-taught full-stack developer building web applications with React, Node.js, Express, and MongoDB.',
    'Alongside my BBA studies, I focus on practical software engineering — from database schemas and API validation to accessible interfaces.',
  ],
  aiNote: 'I use AI coding tools, and I review and test what they produce.',
  japanese: {
    line: '日本語を勉強しています',
    translation: 'I am studying Japanese',
    note: 'JLPT N4 preparation',
  },
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Aadi_Jain_Resume.pdf',
  pythonTools: {
    label: 'Small Python tools on GitHub',
    url: 'https://github.com/aadi-devx97',
  },
};
