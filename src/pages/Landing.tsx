import Hero from '../components/landing/Hero';
import HowItWorks from '../components/landing/HowItWorks';
import Benefits from '../components/landing/Benefits';
import Testimonials from '../components/landing/Testimonials';
import Footer from '../components/landing/Footer';

// DESIGNER NOTE: Landing page assembles all landing components
// Scroll-based layout with smooth transitions

export default function Landing() {
    return (
        <div className="min-h-screen">
            <Hero />
            <HowItWorks />
            <Benefits />
            <Testimonials />
            <Footer />
        </div>
    );
}
