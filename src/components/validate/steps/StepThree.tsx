import TextArea from '../../ui/TextArea';

// DESIGNER NOTE: Step 3 - Target user persona

interface StepThreeProps {
    formData: { targetUser: string };
    onChange: (field: string, value: string) => void;
    errors: Record<string, string>;
}

export default function StepThree({ formData, onChange, errors }: StepThreeProps) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Who is your target user?
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                    Be as specific as possible about who will use your product
                </p>
            </div>

            <TextArea
                label="Target User Persona"
                placeholder="e.g., Solo founders and indie hackers who are building SaaS products, typically age 25-40, tech-savvy, active on Twitter and Product Hunt, earning $3-10k MRR, working alone or with 1-2 team members..."
                required
                rows={8}
                value={formData.targetUser}
                onChange={(e) => onChange('targetUser', e.target.value)}
                error={errors.targetUser}
                showCharCount
                maxChars={400}
                maxLength={400}
                helpText="Include demographics, behaviors, goals, and pain points"
            />

            <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
                <p className="text-sm text-primary-900 dark:text-primary-100">
                    <strong>Tip:</strong> Avoid vague descriptions like "everyone" or "small businesses." The more specific you are, the better you can validate.
                </p>
            </div>
        </div>
    );
}
