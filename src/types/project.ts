export interface Project {
  id: string;
  title: string;
  category: "Web App" | "Mobile" | "Backend" | "Tools";
  description: string;
  image: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}
