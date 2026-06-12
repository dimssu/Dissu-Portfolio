export const profile = {
  name: 'Aryan Singh',
  firstName: 'Aryan',
  lastName: 'Singh',
  role: 'Full-Stack Software Engineer',
  focus: 'building AI-first products',
  location: 'Gurugram, India',
  email: 'aryansi1126@gmail.com',
  summary:
    'Founding engineer at an early-stage startup, owning end-to-end frontend architecture and AI-driven workflows — real-time streaming, RAG pipelines, and agentic systems, shipped fast and from scratch.',
  availability: 'Open to work',
  socials: [
    { platform: 'GitHub', url: 'https://github.com/dimssu' },
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/aryan-singh-9987a11b7/' },
  ],
} as const;

export const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
  'Hello Aryan from your portfolio!'
)}&body=${encodeURIComponent("Hi Aryan, I found your portfolio and wanted to connect!")}`;
