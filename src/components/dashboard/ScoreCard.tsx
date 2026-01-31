import { ValidationResult } from '../../types';
import Card from '../ui/Card';
import { motion } from 'framer-motion';

// DESIGNER NOTE: Enhanced score card with explanations and improvement suggestions
// Shows score, label, explanation, and actionable suggestions

interface ScoreCardProps {
    title: string;
    result: ValidationResult;
    index: number;
}

export default function ScoreCard({ title, result, index }: ScoreCardProps) {
    const { score, label, explanation, suggestions } = result;

    // Determine color based on label
    const getColors = () => {
        if (label === 'Strong') {
            return {
                score: 'text-green-600 dark:text-green-400',
                badge: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
                ring: 'ring-green-500/20'
            };
        } else if (label === 'Moderate') {
            return {
                score: 'text-yellow-600 dark:text-yellow-400',
                badge: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
                ring: 'ring-yellow-500/20'
            };
        } else {
            return {
                score: 'text-orange-600 dark:text-orange-400',
                badge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
                ring: 'ring-orange-500/20'
            };
        }
    };

    const colors = getColors();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
        >
            <Card hover className={`h-full flex flex-col ring-2 ${colors.ring}`}>
                {/* Title - DESIGNER NOTE: Modify card header styling */}
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                    {title}
                </h3>

                {/* Score Display - DESIGNER NOTE: Modify score presentation */}
                <div className="flex items-baseline justify-center gap-2 mb-3">
                    <div className={`text-5xl font-bold ${colors.score}`}>
                        {score}
                    </div>
                    <span className="text-2xl text-gray-400">/100</span>
                </div>

                {/* Label Badge - DESIGNER NOTE: Customize badge appearance */}
                <div className="flex justify-center mb-4">
                    <div className={`inline-block px-4 py-1 rounded-full text-sm font-medium ${colors.badge}`}>
                        {label}
                    </div>
                </div>

                {/* Explanation - DESIGNER NOTE: Modify explanation text styling */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 flex-grow">
                    {explanation}
                </p>

                {/* Suggestions - DESIGNER NOTE: Modify suggestion list styling */}
                {suggestions.length > 0 && (
                    <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
                            💡 How to Improve
                        </p>
                        <ul className="space-y-2">
                            {suggestions.slice(0, 3).map((suggestion, i) => (
                                <li key={i} className="text-xs text-gray-600 dark:text-gray-400 flex gap-2">
                                    <span className="text-primary-500 flex-shrink-0">→</span>
                                    <span>{suggestion}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </Card>
        </motion.div>
    );
}
