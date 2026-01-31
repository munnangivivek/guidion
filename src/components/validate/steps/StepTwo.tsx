import TextArea from '../../ui/TextArea';

// DESIGNER NOTE: Step 2 - Problem being solved

interface StepTwoProps {
    formData: { problem: string };
    onChange: (field: string, value: string) => void;
    errors: Record<string, string>;
}

export default function StepTwo({ formData, onChange, errors }: StepTwoProps) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    What problem are you solving?
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                    Describe the pain point your target users are experiencing
                </p>
            </div>

            <TextArea
                label="Problem Description"
                placeholder="e.g., Indie hackers struggle to maintain consistent social media presence because they're juggling product development, customer support, and marketing. Manual posting is time-consuming and they often forget to post regularly..."
                required
                rows={8}
                value={formData.problem}
                onChange={(e) => onChange('problem', e.target.value)}
                error={errors.problem}
                showCharCount
                maxChars={500}
                maxLength={500}
                helpText="Be specific about who has this problem and why it matters"
            />

            <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
                <p className="text-sm text-primary-900 dark:text-primary-100">
                    <strong>Tip:</strong> A great problem statement includes who has the problem, what the problem is, and why current solutions aren't working.
                </p>
            </div>
        </div>
    );
}
