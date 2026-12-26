export interface ContactData {
  email: string;
  whatsappNumber: string | null; // TODO: Add WhatsApp number from resume
  whatsappPrefill: string;
  linkedinUrl: string;
  githubUrl: string;
  githubUsername: string;
}

export const contact: ContactData = {
  email: 'aadi.jain.x97@gmail.com',
  whatsappNumber: null,
  whatsappPrefill: 'Hi Aadi, I saw your portfolio and want to talk about ',
  linkedinUrl: 'https://www.linkedin.com/in/aadi-jain-a043782b8/',
  githubUrl: 'https://github.com/aadi-devx97',
  githubUsername: 'aadi-devx97',
};
