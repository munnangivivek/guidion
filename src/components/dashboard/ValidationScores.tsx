import { ValidationResults } from '../../types';
import ScoreCard from './ScoreCard';
import { motion } from 'framer-motion';

// DESIGNER NOTE: Grid of validation score cards with overall score display
// Now displays enhanced results with explanations and suggestions

interface ValidationScoresProps {
    results: ValidationResults;
}

export default function ValidationScoresGrid({ results }: ValidationScoresProps) {
    const {
        problemClarity,
        targetUserStrength,
        marketSaturation,
        riskLevel,
        differentiation,
        overallScore
    } = results;

    // Determine overall rating
    const getOverallRating = () => {
        if (overallScore >= 75) return { label: 'Strong', color: 'text-green-600 dark:text-green-400' };
        if (overallScore >= 50) return { label: 'Moderate', color: 'text-yellow-600 dark:text-yellow-400' };
        return { label: 'Needs Work', color: 'text-orange-600 dark:text-orange-400' };
    };

    const overall = getOverallRating();

    return (
        <div>
            {/* Section Header with Overall Score - DESIGNER NOTE: Modify section title */}
            <div className="mb-8">
                <div className="flex items-baseline justify-between mb-4">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Validation Results
                    </h2>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-right"
                    >
                        <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Overall Score</div>
                        <div className={`text-4xl font-bold ${overall.color}`}>
                            {overallScore}/100
                        </div>
                        <div className="text-sm font-medium text-gray-600 dark:text-gray-300">
                            {overall.label}
                        </div>
                    </motion.div>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                    Based on your inputs, here's how your idea scores across key validation metrics
                </p>
            </div>

            {/* Transparency Notice - DESIGNER NOTE: Emphasizes rule-based approach */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
            >
                <div className="flex gap-3">
                    <span className="text-blue-600 dark:text-blue-400 text-xl flex-shrink-0">ℹ️</span>
                    <div>
                        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                            How Scoring Works
                        </h4>
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                            These scores are calculated using transparent, rule-based logic—no AI, no black boxes.
                            Each score comes with specific suggestions to help you improve. Click through the suggestions to strengthen your idea.
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Scores Grid - DESIGNER NOTE: Adjust grid columns and spacing */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ScoreCard
                    title="Problem Clarity"
                    result={problemClarity}
                    index={0}
                />
                <ScoreCard
                    title="Target User Strength"
                    result={targetUserStrength}
                    index={1}
                />
                <ScoreCard
                    title="Market Saturation"
                    result={{
                        ...marketSaturation,
                        explanation: `${marketSaturation.explanation} (${marketSaturation.competitorCount} competitor${marketSaturation.competitorCount !== 1 ? 's' : ''} mentioned)`
                    }}
                    index={2}
                />
                <ScoreCard
                    title="Risk Level"
                    result={riskLevel}
                    index={3}
                />
                <ScoreCard
                    title="Differentiation"
                    result={differentiation}
                    index={4}
                />
            </div>

            {/* Next Steps Callout - DESIGNER NOTE: Modify CTA styling */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-6"
            >
                <h4 className="font-semibold text-primary-900 dark:text-primary-100 mb-2">
                    📝 Ready to Improve Your Scores?
                </h4>
                <p className="text-primary-800 dark:text-primary-200 mb-4">
                    Use the improvement suggestions above to refine your idea. You can return to the form anytime to update your inputs and see how your scores change.
                </p>
                <p className="text-sm text-primary-700 dark:text-primary-300">
                    <strong>Pro tip:</strong> Focus on areas marked "Weak" or "Moderate" first. Small improvements in clarity can make a big difference in validation success.
                </p>
            </motion.div>
        </div>
    );
}
