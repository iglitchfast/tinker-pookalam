export interface CoreTeamMember {
  id: string;
  name: string;
  role: string;
  category: 'lead' | 'head_coordinator' | 'coordinator' | 'lead_role';
  verified?: boolean;
  department: string;
  year: string;
  college: string;
  avatarUrl: string;
  quote: string;
  bio: string;
  skills: string[];
  socials: {
    github?: string;
    instagram?: string;
    linkedin?: string;
    email?: string;
  };
  highlightColor: string;
}

export const coreTeamMembers: CoreTeamMember[] = [
  {
    id: 'anjali-pillai',
    name: 'ANJALI S PILLAI',
    role: 'CAMPUS LEAD',
    category: 'lead',
    verified: true,
    department: 'Dept of Computer Science & Engineering',
    year: 'Final Year 2027',
    college: 'Sree Buddha College of Engineering',
    avatarUrl: '/team/anjali.jpg',
    quote: 'Fostering an open, curious, and collaborative maker culture across SBCE.',
    bio: 'Leading the TinkerHub SBCE Campus Chapter for the 2026 tenure. Directing community strategy, organizing flagship hackathons, mentoring budding developers, and driving institutional tech excellence.',
    skills: ['Community Architecture', 'Strategic Leadership', 'Tech Outreach', 'Event Direction'],
    socials: {
      github: 'https://github.com/Anjali358',
      linkedin: 'https://www.linkedin.com/in/anjali-s-pillai-068a65294/',
      instagram: 'https://www.instagram.com/anjli_nakshathra?utm_source=qr&igsi=cXIzcDFvb2NoeHc1',
      email: 'anjalispillai321@gmail.com'
    },
    highlightColor: '#FFD600'
  },
  {
    id: 'amal-kakkat',
    name: 'AMAL KAKKAT',
    role: 'LEARNING COORDINATOR',
    category: 'coordinator',
    verified: true,
    department: 'Dept of Artificial Intelligence & Machine Learning',
    year: 'Third Year 2028',
    college: 'Sree Buddha College of Engineering',
    avatarUrl: '/team/amal.jpg',
    quote: 'Code is algorithmic poetry. Keep breaking things, keep learning.',
    bio: 'Crafting peer-learning curricula, coding bootcamps, algorithm sprints, and developer tools for the TinkerHub SBCE community. Developer of the SBCE Pookalam Portal.',
    skills: ['Full-Stack Dev', 'Algorithm Design', 'Peer Learning', 'Computational Art'],
    socials: {
      github: 'https://github.com/iglitchfast',
      linkedin: 'https://www.linkedin.com/in/amal-kakkat-624a7732b/',
      instagram: 'https://www.instagram.com/xerophyte__',
      email: 'amaldileep465@gmail.com'
    },
    highlightColor: '#FFD600'
  },
  {
    id: 'saurav-s',
    name: 'Saurav S',
    role: 'OUTREACH LEAD',
    category: 'lead_role',
    verified: true,
    department: 'Dept of Computer Science & Engineering',
    year: 'Final Year 2027',
    college: 'Sree Buddha College of Engineering',
    avatarUrl: '/team/saurav.jpg',
    quote: 'Connecting campus makers to the vibrant Kerala tech ecosystem.',
    bio: 'Outreach Lead building bridge connections between TinkerHub SBCE, industry mentors, alumni networks, and inter-collegiate technical chapters across the state.',
    skills: ['Ecosystem Outreach', 'Public Relations', 'Partnerships', 'Brand Advocacy'],
    socials: {
      github: 'https://github.com/pcssk2004-creator',
      linkedin: 'https://www.linkedin.com/in/saurav-s-outreach',
      instagram: 'https://www.instagram.com/saurav_sreekumar_?utm_source=qr&igsi=YWV4azVoZzdvZnAy',
      email: 'pcssk2004@gmail.com'
    },
    highlightColor: '#FFD600'
  },
  {
    id: 'adithya-s',
    name: 'Adithya S',
    role: 'WIT LEAD',
    category: 'lead_role',
    verified: true,
    department: 'Dept of Electronics & Communication ',
    year: 'Third Year 2028',
    college: 'Sree Buddha College of Engineering',
    avatarUrl: '/team/adithya.jpg',
    quote: 'Empowering women technologists to lead, build, and redefine innovation.',
    bio: 'Women in Tech (WIT) Lead driving inclusive coding initiatives, specialized mentorship circles, hackathon squads, and technical leadership workshops across SBCE.',
    skills: ['WIT Initiatives', 'AI & Data Science', 'Mentorship Circles', 'Inclusion & Outreach'],
    socials: {
      github: 'https://github.com/adithya-s',
      linkedin: 'https://www.linkedin.com/in/adithya-s-b80b13326?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
      instagram: 'https://www.instagram.com/adithyahh_5?igsi=MWp6MzVpNjliMDBtZw%3D%3D&utm_source=qr',
      email: 'adithya4422@gmail.com'
    },
    highlightColor: '#FFD600'
  },
  {
    id: 'parthiv-r',
    name: 'PARTHIV R',
    role: 'HEAD COORDINATOR',
    category: 'head_coordinator',
    verified: true,
    department: 'Dept of Computer Science & Engineering',
    year: 'Final Year 2027',
    college: 'Sree Buddha College of Engineering',
    avatarUrl: '/team/parthiv.jpg',
    quote: 'Turning bold ideas into smooth, high-impact campus tech experiences.',
    bio: 'Head Coordinator spearheading the operational engine of TinkerHub SBCE. Managing sprint executions, hackathon infrastructure, cross-departmental collaborations, and developer workshops.',
    skills: ['Event Operations', 'Technical Coordination', 'Sprint Management', 'Community Relations'],
    socials: {
      github: 'https://github.com/parthiv-sbce',
      linkedin: 'https://www.linkedin.com/in/parthiv-r-57b2b1374?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/parthiv__r?utm_source=qr&igsi=MXFzcmR6OWF3NGJxZg==',
      email: 'parthiv99100@gmail.com'
    },
    highlightColor: '#FFD600'
  },
  {
    id: 'jithu-biju',
    name: 'Jithu Biju',
    role: 'HEAD COORDINATOR',
    category: 'head_coordinator',
    verified: true,
    department: 'Dept of Computer Science & Engineering',
    year: 'Final Year 2027',
    college: 'Sree Buddha College of Engineering',
    avatarUrl: '/team/jithu.jpg',
    quote: 'Empowering students to build, experiment, and bridge hardware & software.',
    bio: 'Head Coordinator driving student engagements, logistics, and technical infrastructure for campus-wide hackathons and Onam Code Sprints.',
    skills: ['Logistics Management', 'Hackathon Lead', 'Team Coordination', 'Student Engagement'],
    socials: {
      github: 'https://github.com/jithu-b',
      linkedin: 'https://linkedin.com/in/jithubiju',
      instagram: 'https://www.instagram.com/_jithx.u_/',
      email: 'jithubiju@sbce.ac.in'
    },
    highlightColor: '#FFD600'
  }
];
