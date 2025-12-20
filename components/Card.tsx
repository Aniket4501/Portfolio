import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = true }: CardProps) {
  const hoverStyles = hover 
    ? "hover:-translate-y-1 hover:shadow-xl transition-all duration-200" 
    : "";
  
  return (
    <div 
      className={`bg-white rounded-2xl p-6 md:p-8 shadow-lg ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}

