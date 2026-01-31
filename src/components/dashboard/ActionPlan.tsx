import { useState } from 'react';
import { motion } from 'framer-motion';
import { ActionItem } from '../../types';
import Card from '../ui/Card';

// DESIGNER NOTE: 7-day action plan with task completion tracking
// Tasks can be toggled complete/incomplete

interface ActionPlanProps {
    actionItems: ActionItem[];
}

export default function ActionPlan({ actionItems: initialItems }: ActionPlanProps) {
    const [items, setItems] = useState(initialItems);

    // Toggle task completion
    const toggleComplete = (day: number) => {
        setItems(prev => prev.map(item =>
            item.day === day ? { ...item, completed: !item.completed } : item
        ));
    };

    const completedCount = items.filter(item => item.completed).length;

    return (
        <div>
            {/* Section Header - DESIGNER NOTE: Modify section title and progress */}
            <div className="mb-8">
                <div className="flex justify-between items-end mb-2">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                        7-Day Action Plan
                    </h2>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        {completedCount} of {items.length} completed
                    </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                    Follow this structured plan to validate your idea with real users
                </p>

                {/* Progress Bar */}
                <div className="mt-4 w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-primary-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${(completedCount / items.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>

            {/* Action Items List - DESIGNER NOTE: Modify list layout and spacing */}
            <div className="space-y-4">
                {items.map((item, index) => (
                    <motion.div
                        key={item.day}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                        <Card
                            hover
                            onClick={() => toggleComplete(item.day)}
                            className={`cursor-pointer transition-all ${item.completed ? 'opacity-60' : ''
                                }`}
                        >
                            <div className="flex gap-4">
                                {/* Checkbox - DESIGNER NOTE: Modify checkbox styling */}
                                <div className="flex-shrink-0">
                                    <div
                                        className={`
                      w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                      ${item.completed
                                                ? 'bg-primary-500 border-primary-500'
                                                : 'border-gray-300 dark:border-gray-600'
                                            }
                    `}
                                    >
                                        {item.completed && (
                                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </div>
                                </div>

                                {/* Day Badge - DESIGNER NOTE: Modify day number styling */}
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                                        <span className="text-primary-600 dark:text-primary-400 font-bold">
                                            Day {item.day}
                                        </span>
                                    </div>
                                </div>

                                {/* Task Content */}
                                <div className="flex-1">
                                    <h3 className={`text-lg font-semibold mb-1 ${item.completed
                                            ? 'line-through text-gray-500 dark:text-gray-500'
                                            : 'text-gray-900 dark:text-white'
                                        }`}>
                                        {item.title}
                                    </h3>
                                    <p className={`text-sm ${item.completed
                                            ? 'text-gray-400 dark:text-gray-600'
                                            : 'text-gray-600 dark:text-gray-400'
                                        }`}>
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Completion Message - DESIGNER NOTE: Customize completion state */}
            {completedCount === items.length && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 text-center"
                >
                    <div className="text-4xl mb-2">🎉</div>
                    <h3 className="text-xl font-bold text-green-900 dark:text-green-100 mb-2">
                        Congratulations!
                    </h3>
                    <p className="text-green-700 dark:text-green-300">
                        You've completed the 7-day validation plan. Use what you've learned to make an informed decision about your idea.
                    </p>
                </motion.div>
            )}
        </div>
    );
}
