// DESIGNER NOTE: Simple footer with branding and links
// Modify link structure and styling as needed

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    {/* Branding - DESIGNER NOTE: Add logo image if available */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                            guid<span className="text-primary-500">i</span>on
                        </h3>
                        <p className="text-gray-400">
                            Validate your startup ideas with confidence
                        </p>
                    </div>

                    {/* Links - DESIGNER NOTE: Add real links when pages exist */}
                    <div>
                        <h4 className="font-semibold text-white mb-3">Product</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary-500 transition-colors">How It Works</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Features</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Pricing</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-3">Company</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary-500 transition-colors">About</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Privacy</a></li>
                        </ul>
                    </div>
                </div>

                {/* Copyright - DESIGNER NOTE: Modify copyright text */}
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>&copy; {currentYear} Guidion. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
