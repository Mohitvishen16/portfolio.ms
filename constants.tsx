
import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Mohit Singh",
  role: "Full Stack Web Developer & CS Engineer",
  bio: "A dedicated, organized, and methodical developer currently pursuing a Bachelor in Technology in Computer Science Engineering. Passionate about building modern web applications with high-quality user experiences and clean typography.",
  skills: [
    { name: "JavaScript", level: 90, category: 'Frontend' },
    { name: "HTML5 / CSS3", level: 95, category: 'Frontend' },
    { name: "TailwindCSS", level: 85, category: 'Frontend' },
    { name: "Node.js", level: 80, category: 'Backend' },
    { name: "MySQL", level: 85, category: 'Backend' },
    { name: "Bootstrap", level: 80, category: 'Frontend' },
    { name: "VS Code", level: 90, category: 'Tools' },
    { name: "Project Management", level: 75, category: 'Tools' },
  ],
  projects: [
    {
      id: "1",
      title: "Bike Rental Website",
      description: "A full-stack application where users can rent bikes. Features include a modern minimalist design and an admin dashboard to add, edit, and remove bikes from the inventory.",
      image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800",
      tags: ["Node.js", "MySQL", "JavaScript", "HTML/CSS"],
      link: "#",
    },
    {
      id: "2",
      title: "Tic Tac Toe (Pro Edition)",
      description: "A high-quality JavaScript game focused on providing a superior user experience with smooth transitions and responsive layout.",
      image: "https://images.unsplash.com/photo-1611996591156-060f3c7582d1?auto=format&fit=crop&q=80&w=800",
      tags: ["JavaScript", "UI/UX", "CSS3"],
      link: "#",
    }
  ],
  experience: [
    {
      company: "Web Development Internship",
      role: "Web Development Intern",
      period: "July 2023 – May 2024",
      description: [
        "Mastered HTML5 features including semantic elements and canvas for rich web content.",
        "Implemented advanced CSS3 properties like custom animations and complex gradients.",
        "Engineered interactive features using JavaScript DOM manipulation techniques.",
        "Developed a comprehensive portfolio showcasing multiple technical projects."
      ]
    },
    {
      company: "Ambalika Institute of Management and Technology",
      role: "B.Tech Computer Science Engineering",
      period: "August 2021 – June 2025",
      description: [
        "Maintaining strong academic performance with a focus on core computer science principles.",
        "Actively participating in technical workshops and project-based learning."
      ]
    }
  ]
};
