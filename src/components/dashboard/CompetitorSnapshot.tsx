import { motion } from 'framer-motion';
import { Competitor } from '../../types';
import Card from '../ui/Card';

// DESIGNER NOTE: Competitor analysis section
// Shows strengths and gaps for each competitor

interface CompetitorSnapshotProps {
    competitors: Competitor[];
}

export default function CompetitorSnapshot({ competitors }: CompetitorSnapshotProps) {
    return (
        <div>
            {/* Section Header - DESIGNER NOTE: Modify section title */}
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Competitor Analysis
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                    Understanding the competitive landscape and opportunities for differentiation
                </p>
            </div>

            {/* Competitors Grid - DESIGNER NOTE: Adjust layout and spacing */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {competitors.map((competitor, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <Card className="h-full">
                            {/* Competitor Name - DESIGNER NOTE: Modify header styling */}
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                                {competitor.name}
                            </h3>

                            {/* Strengths Section */}
                            <div className="mb-4">
                                <h4 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2 flex items-center gap-2">
                                    <span>✓</span> What They Do Well
                                </h4>
                                <ul className="space-y-1">
                                    {competitor.strengths.map((strength, i) => (
                                        <li key={i} className="text-sm text-gray-600 dark:text-gray-400 pl-4">
                                            • {strength}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Gaps Section */}
                            <div>
                                <h4 className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-2 flex items-center gap-2">
                                    <span>→</span> Opportunities for You
                                </h4>
                                <ul className="space-y-1">
                                    {competitor.gaps.map((gap, i) => (
                                        <li key={i} className="text-sm text-gray-600 dark:text-gray-400 pl-4">
                                            • {gap}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Insight Box - DESIGNER NOTE: Customize callout styling */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: competitors.length * 0.1 }}
                className="mt-6 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-6"
            >
                <h4 className="font-semibold text-primary-900 dark:text-primary-100 mb-2">
                    💡 Key Insight
                </h4>
                <p className="text-primary-800 dark:text-primary-200">
                    Competition validates that there's demand for this type of solution. Focus on the gaps and opportunities to differentiate your product and create unique value for your target users.
                </p>
            </motion.div>
        </div>
    );
}
