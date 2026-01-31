import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IdeaFormData, ValidationResults, Competitor, ActionItem } from '../types';
import { validateIdea } from '../lib/validationEngine';
import { generateMockCompetitors } from '../lib/mockCompetitors';
import { generateActionPlan } from '../lib/actionPlanGenerator';
import { detectBusinessType, getBusinessTypeLabel } from '../lib/businessTypeDetection';
import ValidationScoresGrid from '../components/dashboard/ValidationScores';
import CompetitorSnapshot from '../components/dashboard/CompetitorSnapshot';
import ActionPlan from '../components/dashboard/ActionPlan';
import Button from '../components/ui/Button';

// DESIGNER NOTE: Dashboard displays validation results
// Now uses enhanced validation engine with detailed feedback

export default function Dashboard() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<IdeaFormData | null>(null);
    const [results, setResults] = useState<ValidationResults | null>(null);
    const [competitors, setCompetitors] = useState<Competitor[]>([]);
    const [actionItems, setActionItems] = useState<ActionItem[]>([]);

    useEffect(() => {
        // Retrieve form data from localStorage
        const storedData = localStorage.getItem('guidion_idea_data');

        if (!storedData) {
            // No data found, redirect to validate page
            navigate('/validate');
            return;
        }

        const data: IdeaFormData = JSON.parse(storedData);
        setFormData(data);

        // Generate validation results using NEW transparent engine
        const validationResults = validateIdea(data);
        setResults(validationResults);

        // Generate context-aware competitor data
        const competitorData = generateMockCompetitors(data.title, data.competitors, data);
        setCompetitors(competitorData);

        // Generate context-aware action plan
        const plan = generateActionPlan(data);
        setActionItems(plan);
    }, [navigate]);

    // Show loading state while data is being processed
    if (!formData || !results) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-dark-200 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-300">Analyzing your idea...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-200 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header with Logo and Actions - DESIGNER NOTE: Modify header layout */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                    <div>
                        <button
                            onClick={() => navigate('/')}
                            className="text-2xl font-bold text-gray-900 dark:text-white hover:text-primary-500 transition-colors mb-2"
                        >
                            guid<span className="text-primary-500">i</span>on
                        </button>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                                {formData.title}
                            </h1>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
                                {getBusinessTypeLabel(detectBusinessType(formData).primaryType)}
                            </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 mt-1">
                            {formData.description}
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="ghost" onClick={() => navigate('/validate')}>
                            Validate Another Idea
                        </Button>
                        <Button variant="primary" onClick={() => navigate('/')}>
                            Back to Home
                        </Button>
                    </div>
                </div>

                {/* Dashboard Content - DESIGNER NOTE: Modify section spacing */}
                <div className="space-y-16">
                    {/* Validation Scores Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <ValidationScoresGrid results={results} />
                    </motion.div>

                    {/* Competitor Analysis Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <CompetitorSnapshot competitors={competitors} />
                    </motion.div>

                    {/* Action Plan Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <ActionPlan actionItems={actionItems} />
                    </motion.div>
                </div>

                {/* Footer CTA - DESIGNER NOTE: Modify footer styling */}
                <div className="mt-16 text-center border-t border-gray-200 dark:border-gray-700 pt-12">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Ready to validate another idea?
                    </h3>
                    <Button variant="primary" onClick={() => navigate('/validate')}>
                        Start New Validation
                    </Button>
                </div>
            </div>
        </div>
    );
}
