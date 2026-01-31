import TextArea from '../../ui/TextArea';

// DESIGNER NOTE: Step 5 - Founder motivation

interface StepFiveProps {
    formData: { motivation: string };
    onChange: (field: string, value: string) => void;
    errors: Record<string, string>;
}

export default function StepFive({ formData, onChange, errors }: StepFiveProps) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Why does this idea matter to you?
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                    Share your personal connection to this problem and why you're passionate about solving it
                </p>
            </div>

            <TextArea
                label="Your Motivation"
                placeholder="e.g., I've been building SaaS products for 3 years and consistently struggled with social media marketing. I see other indie hackers facing the same challenge in communities. I believe consistent social presence is crucial for growth, but current tools are too complex for our needs..."
                required
                rows={8}
                value={formData.motivation}
                onChange={(e) => onChange('motivation', e.target.value)}
                error={errors.motivation}
                showCharCount
                maxChars={500}
                maxLength={500}
                helpText="Include personal experience, unique insights, or why you're the right person to build this"
            />

            <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
                <p className="text-sm text-primary-900 dark:text-primary-100">
                    <strong>Tip:</strong> Strong founder-market fit often comes from personal experience with the problem. Investors and users trust founders who "scratch their own itch."
                </p>
            </div>
        </div>
    );
}
