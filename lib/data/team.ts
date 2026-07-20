export type TeamMember = { name: string; role: string; image: string };

const ROLE_PLACEHOLDER = "Team Member";

export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Ameer Hamza", role: ROLE_PLACEHOLDER, image: "/Assets/Team/ameer_hamza.jpg" },
  { name: "Fahad", role: ROLE_PLACEHOLDER, image: "/Assets/Team/fahad.jpg" },
  { name: "Faizan", role: ROLE_PLACEHOLDER, image: "/Assets/Team/faizan.jpg" },
  { name: "Hafsa", role: ROLE_PLACEHOLDER, image: "/Assets/Team/hafsa.jpg" },
  { name: "Hamza Alvi", role: ROLE_PLACEHOLDER, image: "/Assets/Team/hamza_alvi.png" },
  { name: "Hasan Alvi", role: ROLE_PLACEHOLDER, image: "/Assets/Team/hasan_alvi.png" },
  { name: "Hassan", role: ROLE_PLACEHOLDER, image: "/Assets/Team/hassan.jpg" },
  { name: "Huzaifa", role: ROLE_PLACEHOLDER, image: "/Assets/Team/huzaifa.jpg" },
  { name: "Iqra", role: ROLE_PLACEHOLDER, image: "/Assets/Team/iqra.jpg" },
  { name: "Laiba", role: ROLE_PLACEHOLDER, image: "/Assets/Team/laiba.jpg" },
  { name: "Mudassar", role: ROLE_PLACEHOLDER, image: "/Assets/Team/mudassar.jpg" },
  { name: "Nouman", role: ROLE_PLACEHOLDER, image: "/Assets/Team/nouman.jpg" },
  { name: "Rahim", role: ROLE_PLACEHOLDER, image: "/Assets/Team/rahim.jpg" },
  { name: "Saeed", role: ROLE_PLACEHOLDER, image: "/Assets/Team/saeed.jpg" },
  { name: "Sarmad", role: ROLE_PLACEHOLDER, image: "/Assets/Team/sarmad.jpg" },
  { name: "Tahir", role: ROLE_PLACEHOLDER, image: "/Assets/Team/tahir.jpg" },
  { name: "Talha", role: ROLE_PLACEHOLDER, image: "/Assets/Team/talha.png" },
  { name: "Talha Zahoor", role: ROLE_PLACEHOLDER, image: "/Assets/Team/talha_zahoor.jpg" },
  { name: "Unaisa", role: ROLE_PLACEHOLDER, image: "/Assets/Team/unaisa.jpg" },
  { name: "Usman", role: ROLE_PLACEHOLDER, image: "/Assets/Team/usman.jpg" },
  { name: "Zabeeh", role: ROLE_PLACEHOLDER, image: "/Assets/Team/zabeeh.jpg" },
  { name: "Zeerik", role: ROLE_PLACEHOLDER, image: "/Assets/Team/zeerik.jpg" },
];

// Home page section shows a short preview; the /team route lists everyone.
export const FEATURED_TEAM_MEMBERS: TeamMember[] = TEAM_MEMBERS.slice(0, 4);
