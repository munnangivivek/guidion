import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { IdeaFormData } from '../../types';
import Button from '../ui/Button';
import ProgressBar from '../ui/ProgressBar';
import StepOne from './steps/StepOne';
import StepTwo from './steps/StepTwo';
import StepThree from './steps/StepThree';
import StepFour from './steps/StepFour';
import StepFive from './steps/StepFive';

// DESIGNER NOTE: Main form container managing multi-step flow
// Logic is separated from UI for easy redesign

const TOTAL_STEPS = 5;
const STEP_LABELS = ['Basics', 'Problem', 'Users', 'Competition', 'Motivation'];

export default function IdeaSubmissionForm() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Form data state
    const [formData, setFormData] = useState<IdeaFormData>({
        title: '',
        description: '',
        problem: '',
        targetUser: '',
        competitors: '',
        motivation: '',
    });

    // Update form field
    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    // Validate current step
    const validateStep = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (currentStep === 1) {
            if (!formData.title.trim()) newErrors.title = 'Idea title is required';
            if (!formData.description.trim()) newErrors.description = 'Description is required';
            if (formData.description.length < 20) newErrors.description = 'Description should be at least 20 characters';
        } else if (currentStep === 2) {
            if (!formData.problem.trim()) newErrors.problem = 'Problem description is required';
            if (formData.problem.length < 50) newErrors.problem = 'Please provide more detail (at least 50 characters)';
        } else if (currentStep === 3) {
            if (!formData.targetUser.trim()) newErrors.targetUser = 'Target user description is required';
            if (formData.targetUser.length < 30) newErrors.targetUser = 'Please be more specific (at least 30 characters)';
        } else if (currentStep === 4) {
            if (!formData.competitors.trim()) newErrors.competitors = 'Please describe existing alternatives';
            if (formData.competitors.length < 30) newErrors.competitors = 'Please provide more detail (at least 30 characters)';
        } else if (currentStep === 5) {
            if (!formData.motivation.trim()) newErrors.motivation = 'Please share your motivation';
            if (formData.motivation.length < 30) newErrors.motivation = 'Please tell us more (at least 30 characters)';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle next button
    const handleNext = () => {
        if (validateStep()) {
            if (currentStep < TOTAL_STEPS) {
                setCurrentStep(prev => prev + 1);
            }
        }
    };

    // Handle back button
    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };

    // Handle form submission
    const handleSubmit = () => {
        if (validateStep()) {
            // Store form data in localStorage for dashboard to access
            localStorage.setItem('guidion_idea_data', JSON.stringify(formData));
            navigate('/dashboard');
        }
    };

    // Render current step component
    const renderStep = () => {
        const stepProps = {
            formData,
            onChange: handleChange,
            errors,
        };

        switch (currentStep) {
            case 1:
                return <StepOne {...stepProps} />;
            case 2:
                return <StepTwo {...stepProps} />;
            case 3:
                return <StepThree {...stepProps} />;
            case 4:
                return <StepFour {...stepProps} />;
            case 5:
                return <StepFive {...stepProps} />;
            default:
                return null;
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            {/* Progress Bar - DESIGNER NOTE: Modify progress styling */}
            <div className="mb-8">
                <ProgressBar
                    currentStep={currentStep}
                    totalSteps={TOTAL_STEPS}
                    stepLabels={STEP_LABELS}
                />
            </div>

            {/* Step Content with Animation - DESIGNER NOTE: Modify transition effects */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {renderStep()}
                </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons - DESIGNER NOTE: Modify button layout and spacing */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={currentStep === 1}
                >
                    ← Back
                </Button>

                {currentStep < TOTAL_STEPS ? (
                    <Button variant="primary" onClick={handleNext}>
                        Next →
                    </Button>
                ) : (
                    <Button variant="primary" onClick={handleSubmit}>
                        Get Validation Results →
                    </Button>
                )}
            </div>
        </div>
    );
}
