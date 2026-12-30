import mealPlannerImage from "../Assets/images/projects/meal-planner.jpg";
import geminiChatImage from "../Assets/images/projects/gemini-chat.jpg";
import cmsDesignImage from "../Assets/images/projects/cms-design.jpg";
import portfolioImage from "../Assets/images/projects/portfolio.jpg";
import supplyChainImage from "../Assets/images/projects/supplyChainImage.jfif";
import hotelBookingImage from "../Assets/images/projects/hotelanalysis.jfif";
import jsd from "../Assets/certificates/juniorsoftware.pdf";
import advancedJava from "../Assets/certificates/Advancedjava.pdf";
import bigData from "../Assets/certificates/Bigdata.pdf";
import dataStructures from "../Assets/certificates/Data Structure_nptel.pdf";
export const profile = {
  name: "Azaarudeen A",
  phone: "+91 9514326374",
  phoneLink: "tel:+919514326374",
  email: "engrazaarudeen@gmail.com",
  emailLink: "mailto:engrazaarudeen@gmail.com",
  contactEmailLink:
    "https://mail.google.com/mail/?view=cm&fs=1&to=engrazaarudeen%40gmail.com&su=Reaching%20out%20from%20your%20portfolio&body=Hi%20Azaarudeen%2C%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20wanted%20to%20get%20in%20touch%20regarding%20%5Ba%20job%20opportunity%20%2F%20a%20project%20collaboration%20%2F%20a%20quick%20question%5D.%0D%0A%0D%0AA%20bit%20about%20me%20%2F%20what%20I%27m%20looking%20for%3A%0D%0A%5BWrite%20a%20short%20note%20here%5D%0D%0A%0D%0ABest%2C%0D%0A%5BYour%20Name%5D%0D%0A%5BYour%20Company%20%2F%20Role%20or%20Link%5D",
  whatsappLink: "https://wa.me/919514326374",
  location: "Chennai, India",
  github: "https://github.com/azaarudeen-a",
  linkedin: "https://www.linkedin.com/in/azaarudeena-7ba2b3306/",
};

export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "work"],
  ["Certifications", "certifications"],
  ["Education", "education"],
];

export const skillGroups = [
  {
    title: "Programming & Computer Science",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
    alt: "Source code displayed on a computer screen",
    skills: [
      "JavaScript",
      "Java",
      "C",
      "Python",
      "Data Structures",
      "OOPs (Object-Oriented Programming)",
    ],
  },
  {
    title: "Web & App Development",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    alt: "Laptop and workspace used for web development",
    skills: [
      "React.js",
      "React Native",
      "Node.js",
      "HTML5",
      "CSS",
      ".NET",
      "ASP.NET Core",
    ],
  },
  {
    title: "Databases & Developer Tools",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    alt: "Rows of data center servers",
    skills: ["MS SQL Server", "MongoDB", "PostgreSQL", "Firebase", "GitHub"],
  },
  {
    title: "Design",
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=900&q=80",
    alt: "Designer planning a user interface",
    skills: ["Figma", "UI/UX Design"],
  },
  {
    title: "Testing",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    alt: "Team collaborating around a computer",
    skills: ["Functional Testing", "Unit Testing"],
  },
];

export const certifications = [
  {
    name: "GH-300: GitHub Copilot",
    icon: "fab fa-github",
    fileUrl: "",
  },
  {
    name: "Data Structures using Java",
    icon: "fas fa-sitemap",
    fileUrl: dataStructures,
  },
  {
    name: "Claude Certified Associate",
    icon: "fas fa-certificate",
    fileUrl: "",
  },
  {
    name: "Junior Software Developer",
    icon: "fas fa-laptop-code",
    fileUrl: jsd,
  },
  {
    name: "Big Data Analytics using R Language",
    icon: "fas fa-chart-line",
    fileUrl: bigData,
  },
  {
    name: "Advanced Java Programming",
    icon: "fab fa-java",
    fileUrl: advancedJava,  
  },

];

export const projects = [
  {
    title: "Personal Portfolio Website",
    description:
      "Built a responsive React portfolio to showcase my skills, experience, and projects. Features an animated background, typewriter introduction, and automatically scrolling project and skills carousels.",
    image: portfolioImage,
    alt: "Portfolio website displayed on a laptop",
    stack: ["React", "Vite", "JavaScript", "CSS"],
    projectUrl: "https://github.com/azaarudeen01/My_Portfolio",
    codeUrl: "https://github.com/azaarudeen01/My_Portfolio",
  },
  {
    title: "AI-Powered Digital Meal Planner",
    description:
      "Created a personalized meal planner that scans available kitchen ingredients and suggests recipes through external API integration. Built web and mobile applications.",
    image: mealPlannerImage,
    alt: "Fresh ingredients prepared for meal planning",
    stack: ["React", "Flutter", "REST API Integration"],
    projectUrl: "",
    codeUrl: "",
  },
  {
    title: "SupplyChain 360",
    description:
      "Developed a comprehensive supply chain management solution to optimize inventory tracking and logistics operations.",
    image: supplyChainImage,
    alt: "Supply chain management visualization",
    stack: ["React", "ASP.NET", "MS SQL Server"],
    projectUrl: "",
    codeUrl: "",
  },
  {
    title: "ChatGPT Clone Using Gemini API",
    description:
      "Integrated Gemini API with custom backend endpoints for chatbot conversations and designed a clear, user-friendly chat interface.",
    image: geminiChatImage,
    alt: "Abstract artificial intelligence illustration",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Gemini API"],
    projectUrl: "https://github.com/Azaarudeen/AI-Mate-Gemini-AI-clone-",
    codeUrl: "https://github.com/Azaarudeen/AI-Mate-Gemini-AI-clone-",
  },
  {
    title: "Hotel Booking Analysis",
    description:
      "Analyzed hotel booking data to identify trends, patterns, and insights for better decision-making in the hospitality industry.",
    image: hotelBookingImage,
    alt: "Hotel booking analysis visualization",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib"],
    projectUrl: "https://github.com/Azaarudeen/Hotel-booking-analysis-project",
    codeUrl: "https://github.com/Azaarudeen/Hotel-booking-analysis-project",
  }
];

export const experiences = [
  {
    role: "Programmer Analyst Trainee",
    company: "Cognizant Technology Solutions",
    location: "Chennai, India",
    period: "April 2026 - Present",
    responsibilities: [],
    fileUrl: "",
  },
  {
    role: "Full Stack Developer Intern",
    company: "Durga Techn",
    location: "Coimbatore, India",
    period: "January 2024",
    responsibilities: [],
    fileUrl: "",
  },
  {
    role: "Robotics Intern",
    company: "Kodacy",
    location: "Remote",
    period: "July 2023",
    responsibilities: [],
    fileUrl: "",
  }
];
