import { motion } from 'framer-motion';

// DESIGNER NOTE: Progress bar for multi-step forms
// Shows current progress and step completion

interface ProgressBarProps {
    currentStep: number;
    totalSteps: number;
    stepLabels?: string[];
}

export default function ProgressBar({ currentStep, totalSteps, stepLabels = [] }: ProgressBarProps) {
    const progress = (currentStep / totalSteps) * 100;

    return (
        <div className="w-full">
            {/* Progress percentage text - DESIGNER NOTE: Modify text styling here */}
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Step {currentStep} of {totalSteps}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                    {Math.round(progress)}% complete
                </span>
            </div>

            {/* Progress bar - DESIGNER NOTE: Modify bar height and colors here */}
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-primary-500 to-primary-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                />
            </div>

            {/* Step indicators - DESIGNER NOTE: Modify dot size and spacing here */}
            {stepLabels.length > 0 && (
                <div className="flex justify-between mt-4">
                    {stepLabels.map((label, index) => {
                        const stepNumber = index + 1;
                        const isComplete = stepNumber < currentStep;
                        const isCurrent = stepNumber === currentStep;

                        return (
                            <div key={index} className="flex flex-col items-center flex-1">
                                <div
                                    className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mb-2
                    transition-colors duration-200
                    ${isComplete ? 'bg-primary-500 text-white' : ''}
                    ${isCurrent ? 'bg-primary-500 text-white ring-4 ring-primary-200 dark:ring-primary-900' : ''}
                    ${!isComplete && !isCurrent ? 'bg-gray-200 dark:bg-gray-700 text-gray-500' : ''}
                  `}
                                >
                                    {isComplete ? '✓' : stepNumber}
                                </div>
                                <span className={`text-xs text-center ${isCurrent ? 'text-gray-900 dark:text-gray-100 font-medium' : 'text-gray-500'}`}>
                                    {label}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
