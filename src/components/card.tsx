import { cn } from "@/lib/utils";

export interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ title, children, className }: CardProps) => {
  return (
    <div className={cn(
      "rounded-lg border bg-white dark:bg-gray-800 p-6 shadow-sm",
      "hover:shadow-md transition-shadow",
      className,
    )}>
      {title && (
        <h3 className="text-xl font-medium text-gray-800 dark:text-gray-100 mb-4">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};