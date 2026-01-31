import { motion } from 'framer-motion';
import Card from '../ui/Card';

// DESIGNER NOTE: Testimonials section with mock founder quotes
// Replace with real testimonials when available

export default function Testimonials() {
    const testimonials = [
        {
            quote: "Guidion helped me realize my initial idea had too much competition. I pivoted early and saved months of wasted effort.",
            author: "Sarah Chen",
            role: "Indie Hacker",
            avatar: "👩‍💻",
        },
        {
            quote: "The 7-day action plan gave me a clear roadmap. I validated my idea with real users before writing a single line of code.",
            author: "Marcus Rodriguez",
            role: "First-time Founder",
            avatar: "👨‍💼",
        },
        {
            quote: "As a college student, I had no idea where to start. Guidion's structured approach made validation feel achievable.",
            author: "Priya Patel",
            role: "Student Entrepreneur",
            avatar: "👩‍🎓",
        },
    ];

    return (
        <section className="py-20 px-4 bg-white dark:bg-dark-200">
            <div className="max-w-6xl mx-auto">
                {/* Section Header - DESIGNER NOTE: Modify heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Loved by Founders
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300">
                        See what early-stage founders are saying
                    </p>
                </motion.div>

                {/* Testimonials Grid - DESIGNER NOTE: Adjust grid and spacing */}
                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full">
                                {/* Quote - DESIGNER NOTE: Modify quote styling */}
                                <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
                                    "{testimonial.quote}"
                                </p>

                                {/* Author Info - DESIGNER NOTE: Replace avatar emoji with images */}
                                <div className="flex items-center gap-3">
                                    <div className="text-3xl">{testimonial.avatar}</div>
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {testimonial.author}
                                        </p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {testimonial.role}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
