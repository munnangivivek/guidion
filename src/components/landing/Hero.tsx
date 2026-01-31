import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

// DESIGNER NOTE: Hero section - modify headline, colors, and spacing here
// The layout is centered with max-width constraint

export default function Hero() {
    const navigate = useNavigate();

    // Smooth scroll to how-it-works section
    const scrollToHowItWorks = () => {
        const element = document.getElementById('how-it-works');
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-white to-gray-50 dark:from-dark-200 dark:to-dark-100">
            <div className="max-w-4xl mx-auto text-center">
                {/* Logo - DESIGNER NOTE: Replace with actual logo image if needed */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                >
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-2">
                        guid<span className="text-primary-500">i</span>on
                    </h1>
                </motion.div>

                {/* Headline - DESIGNER NOTE: Modify headline text and sizing here */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
                >
                    Validate Your Startup Idea
                    <br />
                    <span className="text-primary-500">Before Building</span>
                </motion.h2>

                {/* Subheadline - DESIGNER NOTE: Modify description text here */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto"
                >
                    Get structured insights, competitor analysis, and a 7-day action plan
                    to validate your idea with confidence.
                </motion.p>

                {/* CTA Buttons - DESIGNER NOTE: Modify button styles and spacing here */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <Button
                        variant="primary"
                        onClick={() => navigate('/validate')}
                        className="text-lg px-8 py-4 w-full sm:w-auto"
                    >
                        Validate Your Idea →
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={scrollToHowItWorks}
                        className="text-lg px-8 py-4 w-full sm:w-auto"
                    >
                        See How It Works
                    </Button>
                </motion.div>

                {/* Social proof - DESIGNER NOTE: Add real stats when available */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-16 text-sm text-gray-500 dark:text-gray-400"
                >
                    Trusted by early-stage founders worldwide
                </motion.div>
            </div>
        </section>
    );
}
