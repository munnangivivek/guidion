import TextArea from '../../ui/TextArea';

// DESIGNER NOTE: Step 4 - Existing competitors and alternatives

interface StepFourProps {
    formData: { competitors: string };
    onChange: (field: string, value: string) => void;
    errors: Record<string, string>;
}

export default function StepFour({ formData, onChange, errors }: StepFourProps) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    What are the alternatives?
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                    List existing solutions, competitors, or how people solve this problem today
                </p>
            </div>

            <TextArea
                label="Competitors & Alternatives"
                placeholder="e.g., Buffer and Hootsuite are the main competitors, but they're expensive ($60+/month) and have too many features. Most indie hackers just post manually or use free tools like TweetDeck, but that doesn't work well across platforms..."
                required
                rows={8}
                value={formData.competitors}
                onChange={(e) => onChange('competitors', e.target.value)}
                error={errors.competitors}
                showCharCount
                maxChars={500}
                maxLength={500}
                helpText="Mention both direct competitors and current workarounds"
            />

            <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
                <p className="text-sm text-primary-900 dark:text-primary-100">
                    <strong>Tip:</strong> If there are no competitors, that might be a red flag. Include manual processes or workarounds people currently use.
                </p>
            </div>
        </div>
    );
}
