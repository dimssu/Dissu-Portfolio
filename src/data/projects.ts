import ChatBotVideo from '../assets/ProjectMedia/Chatbot.mp4';
import ChatBotPoster from '../assets/ProjectMedia/Chatbot-poster.webp';
import MudraVideo from '../assets/ProjectMedia/MudraGuide.mp4';
import MudraPoster from '../assets/ProjectMedia/MudraGuide-poster.webp';
import GuruGangVideo from '../assets/ProjectMedia/Gurugang.mp4';
import GuruGangPoster from '../assets/ProjectMedia/Gurugang-poster.webp';

export interface Project {
  name: string;
  tagline: string;
  video?: string;
  poster?: string;
  tech: string[];
  description: string;
  live: string;
}

export const projects: Project[] = [
  {
    name: 'Natak TV',
    tagline: 'Native shell for a streaming web app',
    tech: ['Expo', 'React Native', 'WebView', 'Google Sign-In', 'Secure Store'],
    description:
      'Shipped as a mobile app using Expo: a native shell hosting the existing web experience inside a WebView. Native Google Sign-In with secure token storage, session bridged into the WebView via localStorage sync, and bidirectional logout signaling over postMessage.',
    live: 'https://app.nataktv.com/',
  },
  {
    name: 'cha-ai',
    tagline: 'Drop-in AI chatbot package for React',
    video: ChatBotVideo,
    poster: ChatBotPoster,
    tech: ['TypeScript', 'React', 'Vite', 'react-markdown'],
    description:
      'Versatile, easily integrable chatbot package: a React-based chatbot with context-aware assistance that can be embedded into any application, with a customizable UI that matches the host platform.',
    live: 'https://cha-ai.dimssu.com/',
  },
  {
    name: 'Mudra',
    tagline: 'SSO microservice with JWT issuance',
    video: MudraVideo,
    poster: MudraPoster,
    tech: ['Node.js', 'Express', 'TypeScript', 'MongoDB', 'Redis', 'React'],
    description:
      'A secure, scalable single-sign-on microservice that generates and validates JWT tokens across an ecosystem of apps — shipped with a guide site covering full integration instructions.',
    live: 'https://mudra-guide.dimssu.com',
  },
  {
    name: 'Guru Gang',
    tagline: 'Interactive learning platform with AI assist',
    video: GuruGangVideo,
    poster: GuruGangPoster,
    tech: ['React', 'face-api.js', 'Gemini API', 'Node.js', 'MongoDB'],
    description:
      'Courses, quizzes, assignments, and concept battles for students and teachers — with progress tracking, a distraction-free focus room, and an AI-powered assistant.',
    live: 'https://guru-gang.dimssu.com',
  },
];
