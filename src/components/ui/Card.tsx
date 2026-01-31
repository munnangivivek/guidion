import { motion } from 'framer-motion';
import { ReactNode } from 'react';

// DESIGNER NOTE: Card component provides consistent container styling
// Modify padding, borders, shadows, and hover effects here

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    onClick?: () => void;
}

export default function Card({ children, className = '', hover = false, onClick }: CardProps) {
    // DESIGNER NOTE: Adjust these classes to change card appearance globally
    const baseClasses = 'bg-white dark:bg-dark-100 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm';
    const hoverClasses = hover ? 'cursor-pointer hover:shadow-md transition-shadow duration-200' : '';

    const cardContent = (
        <div className={`${baseClasses} ${hoverClasses} ${className}`} onClick={onClick}>
            {children}
        </div>
    );

    if (hover) {
        return (
            <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
            >
                {cardContent}
            </motion.div>
        );
    }

    return cardContent;
}
