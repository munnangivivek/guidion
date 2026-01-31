import { motion } from 'framer-motion';
import Card from '../ui/Card';

// DESIGNER NOTE: Explains the 4-step validation process
// Each step is a card with icon, title, and description

export default function HowItWorks() {
    const steps = [
        {
            number: 1,
            title: 'Submit Your Idea',
            description: 'Share your startup idea and answer a few key questions. Takes less than 5 minutes.',
            icon: '💡',
        },
        {
            number: 2,
            title: 'Get Instant Analysis',
            description: 'Receive validation scores analyzing problem clarity, market fit, and differentiation.',
            icon: '📊',
        },
        {
            number: 3,
            title: 'Competitor Insights',
            description: 'Discover similar products, their strengths, and opportunities for differentiation.',
            icon: '🔍',
        },
        {
            number: 4,
            title: 'Action Plan',
            description: 'Follow a structured 7-day plan to validate your idea with real users.',
            icon: '✅',
        },
    ];

    return (
        <section id="how-it-works" className="py-20 px-4 bg-white dark:bg-dark-200">
            <div className="max-w-6xl mx-auto">
                {/* Section Header - DESIGNER NOTE: Modify section title here */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        How It Works
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Four simple steps to validate your startup idea and build with confidence
                    </p>
                </motion.div>

                {/* Steps Grid - DESIGNER NOTE: Change grid layout, spacing, or card design here */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card hover className="h-full text-center">
                                {/* Icon - DESIGNER NOTE: Replace emoji with SVG icons if preferred */}
                                <div className="text-5xl mb-4">{step.icon}</div>

                                {/* Step Number - DESIGNER NOTE: Modify badge styling here */}
                                <div className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 rounded-full text-sm font-medium mb-3">
                                    Step {step.number}
                                </div>

                                {/* Title and Description */}
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    {step.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {step.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
