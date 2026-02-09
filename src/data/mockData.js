export const heroContent = {
  title: 'My Building-U',
  subtitle: 'RENEW is the NEW NEW',
  headerLeft: 'Building-U Logo',
  headerRight: ''
};

const profileIcon = new URL(
  '../../assets/Plede-a-thon campaign page/profile.png.jpg',
  import.meta.url
).href;

export const headerProfileIcon = new URL(
  '../../assets/Plede-a-thon campaign page/question-mark.jpeg',
  import.meta.url
).href;

const sustainabilityIcon = new URL(
  '../../assets/Plede-a-thon campaign page/sustainability-log.png.jpg',
  import.meta.url
).href;

export const sectionItems = [
  {
    id: 'profile',
    label: 'About sustainability',
    icon: profileIcon,
    iconAlt: 'About'
  },
  {
    id: 'how',
    label: 'How does it work?',
    icon: headerProfileIcon,
    iconAlt: 'How'
  },
  {
    id: 'sustainability',
    label: 'My Sustainability Log',
    icon: sustainabilityIcon,
    iconAlt: 'Sustainability'
  }
];


