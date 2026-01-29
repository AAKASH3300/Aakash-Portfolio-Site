import { Experience } from "@/types/experience";

export const experienceData: Experience[] = [
  {
    id: "1",
    company: "Aaludra Technology Solutions Pvt Ltd",
    position: "Junior Software Engineer",
    startDate: "2022", // Estimated based on 2.3+ years from 2025/2026 context or current date
    endDate: "Present",
    current: true,
    description: "Dedicated Backend Java Developer specialized in developing end-to-end software project lifecycle and delivering distributed multi-tier applications for Ticketing and HRMS domains.",
    achievements: [
      "Designed and deployed microservices architectures ensuring modular, scalable, and maintainable code.",
      "Optimized SQL and NoSQL databases to ensure efficient data management in high-volume environments.",
      "Collaborated in agile environments to deliver high-quality backend solutions aligning with business needs.",
      "Provided expert technical support to clients, resolving software-related issues."
    ],
    technologies: ["Java", "Spring Boot", "ReactJS", "GraphQL", "Kafka", "Docker"]
  }
];
