import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Programs from '../components/Programs';
import Benefits from '../components/Benefits';
import Instructors from '../components/Instructors';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Schedule from '../components/Schedule';
import Achievements from '../components/Achievements';
import CTA from '../components/CTA';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
    return (
        <div className="min-h-screen relative bg-bg-primary">
            <Navbar />

            <main>
                <Hero />
                <About />
                <Programs />
                <Benefits />
                <Instructors />
                <Gallery />
                <Testimonials />
                <Schedule />
                <Achievements />
                <CTA />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}
