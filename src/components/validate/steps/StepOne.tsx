import Input from '../../ui/Input';
import TextArea from '../../ui/TextArea';

// DESIGNER NOTE: Step 1 - Idea title and one-line description
// Simple inputs with validation

interface StepOneProps {
    formData: { title: string; description: string };
    onChange: (field: string, value: string) => void;
    errors: Record<string, string>;
}

export default function StepOne({ formData, onChange, errors }: StepOneProps) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Let's start with the basics
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                    Give your idea a name and describe it in one sentence
                </p>
            </div>

            <Input
                label="Idea Title"
                placeholder="e.g., SocialScheduler for Indie Hackers"
                required
                value={formData.title}
                onChange={(e) => onChange('title', e.target.value)}
                error={errors.title}
                helpText="Make it catchy and descriptive"
            />

            <TextArea
                label="One-Line Description"
                placeholder="e.g., A simple social media scheduling tool built specifically for solo founders and indie hackers"
                required
                rows={3}
                value={formData.description}
                onChange={(e) => onChange('description', e.target.value)}
                error={errors.description}
                showCharCount
                maxChars={150}
                maxLength={150}
                helpText="Keep it concise - what does your idea do?"
            />
        </div>
    );
}
