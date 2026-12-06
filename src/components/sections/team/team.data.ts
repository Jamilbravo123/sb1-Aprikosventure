import type { TeamMember } from './types';
// Portraits share one backdrop and framing (face size/position) — see memory/reference_team_portretter.md
import jamilPortrait from '../../../assets/images/team/jamil.jpg';
import saraPortrait from '../../../assets/images/team/sara.jpg';
import robertPortrait from '../../../assets/images/team/robert.jpg';
import farooqPortrait from '../../../assets/images/team/farooq.jpg';
import vishalPortrait from '../../../assets/images/team/vishal.jpg';

export const teamMembers: TeamMember[] = [
  {
    name: 'Jamil Rehman',
    role: 'Founder & Chairman',
    image: jamilPortrait,
    bio: 'Serial entrepreneur with 15+ years of experience in technology and venture building.',
    shortBio: 'Entrepreneur focused on AI, digital assets and cross-border ventures.',
    social: {
      linkedin: 'https://www.linkedin.com/in/jamil-rehman-725961222',
      email: 'jamil@aprikosventure.com'
    }
  },
  {
    name: 'Sara Rana',
    role: 'Co-founder & CEO',
    image: saraPortrait,
    bio: 'Masters in Data Science with a passion for innovation and entrepreneurship.',
    shortBio: 'Technology-driven brand and growth strategist.',
    social: {
      linkedin: 'https://no.linkedin.com/in/sara-rana-35640a2a2',
      email: 'sara@aprikosventure.com'
    }
  },
  {
    name: 'Robert Lyngmoe',
    role: 'Venture Builder',
    image: robertPortrait,
    bio: 'Experienced venture builder driving innovation and growth across the Aprikos ecosystem.',
    shortBio: 'Operational leader with expertise in scaling Nordic ventures.',
    social: {
      linkedin: 'https://www.linkedin.com/in/lyngmoe/'
    }
  },
  {
    name: 'Dr. Farooq Maqsood',
    role: 'Co-founder & Venture Builder',
    image: farooqPortrait,
    bio: 'Farooq brings extensive clinical experience and domain expertise to spearhead our health innovation ventures.',
    shortBio: 'Clinical expert bridging healthcare and technology.',
    social: {
      linkedin: 'https://www.linkedin.com/in/farooq-maqsood-437b3361/'
    }
  },
  {
    name: 'Vishal Sarna',
    role: 'Partner & Venture Builder',
    image: vishalPortrait,
    bio: 'As a property expert, Vishal knows how to build something up from the start. He brings deep industry knowledge and strategic insight to our team.',
    shortBio: 'Property and investment specialist across European markets.',
    social: {
      linkedin: 'https://www.linkedin.com/in/vishal-sarna-60a794338/'
    }
  }
] as const;