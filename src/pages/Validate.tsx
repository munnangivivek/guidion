import { useNavigate } from 'react-router-dom';
import IdeaSubmissionForm from '../components/validate/IdeaSubmissionForm';
import Button from '../components/ui/Button';

// DESIGNER NOTE: Validate page with form container
// Simple centered layout with back navigation

export default function Validate() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-200 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header with Logo and Back Button - DESIGNER NOTE: Modify header layout */}
                <div className="flex justify-between items-center mb-12">
                    <button
                        onClick={() => navigate('/')}
                        className="text-2xl font-bold text-gray-900 dark:text-white hover:text-primary-500 transition-colors"
                    >
                        guid<span className="text-primary-500">i</span>on
                    </button>
                    <Button variant="ghost" onClick={() => navigate('/')}>
                        ← Back to Home
                    </Button>
                </div>

                {/* Page Title - DESIGNER NOTE: Modify title styling */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Validate Your Startup Idea
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300">
                        Answer a few questions to get instant validation insights
                    </p>
                </div>

                {/* Form Container - DESIGNER NOTE: Modify form container styling */}
                <div className="bg-white dark:bg-dark-100 rounded-2xl shadow-lg p-8 md:p-12">
                    <IdeaSubmissionForm />
                </div>
            </div>
        </div>
    );
}
