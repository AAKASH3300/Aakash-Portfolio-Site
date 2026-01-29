export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "DevOps & Cloud" | "Tools";
  proficiency: "Expert" | "Advanced" | "Intermediate";
  icon: string; // The skill icon name for reference or potential icon component
  description: string;
}
