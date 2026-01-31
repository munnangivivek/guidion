import { motion } from 'framer-motion';
import Card from '../ui/Card';

// DESIGNER NOTE: Benefits section highlighting product value
// Grid layout with icons and benefit descriptions

export default function Benefits() {
    const benefits = [
        {
            title: 'Save Time & Money',
            description: 'Avoid spending months building something nobody wants. Validate first, build later.',
            icon: '⏰',
        },
        {
            title: 'Understand Competition',
            description: 'Know who you\'re up against and find opportunities to differentiate your solution.',
            icon: '🎯',
        },
        {
            title: 'Actionable Next Steps',
            description: 'Get a clear 7-day plan with specific tasks to validate your idea with real users.',
            icon: '📋',
        },
        {
            title: 'Build Confidence',
            description: 'Make informed decisions backed by structured analysis and market insights.',
            icon: '💪',
        },
    ];

    return (
        <section className="py-20 px-4 bg-gray-50 dark:bg-dark-100">
            <div className="max-w-6xl mx-auto">
                {/* Section Header - DESIGNER NOTE: Modify section title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Why Validate Your Idea?
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Most startups fail because they build products nobody needs. Don't be part of that statistic.
                    </p>
                </motion.div>

                {/* Benefits Grid - DESIGNER NOTE: Adjust grid columns and spacing */}
                <div className="grid md:grid-cols-2 gap-6">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card hover className="h-full">
                                <div className="flex gap-4">
                                    {/* Icon - DESIGNER NOTE: Replace with custom icons if needed */}
                                    <div className="text-4xl flex-shrink-0">{benefit.icon}</div>

                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                            {benefit.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
