import { ReactNode } from "react";
import Link from "next/link";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  className?: string;
}

export default function Button({ 
  children, 
  href, 
  variant = "primary",
  onClick,
  className = ""
}: ButtonProps) {
  const baseStyles = "px-8 py-4 rounded-full font-medium transition-colors inline-block text-center";
  
  const variantStyles = {
    primary: "bg-purple text-white hover:bg-purple-600",
    secondary: "bg-white text-gray-900 border-2 border-gray-200 hover:border-gray-300",
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName}>
      {children}
    </button>
  );
}

