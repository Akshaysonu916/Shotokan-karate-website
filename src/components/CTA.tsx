import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function CTA() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    return (
        <section className="relative py-24 bg-primary overflow-hidden">
            {/* Background Graphic */}
            <div className="absolute inset-0 z-0 opacity-10">
                <svg fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute w-full h-full text-accent">
                    <path d="M0,0 L100,100 L0,100 Z"></path>
                </svg>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white mb-6 leading-tight">
                        Start Your Martial Arts <br className="hidden sm:block" />
                        <span className="text-accent underline decoration-4 underline-offset-8">Journey Today</span>
                    </h2>
                    <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                        Join hundreds of students developing discipline, confidence, and real-world self-defense skills.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <a
                            href="#contact"
                            className="bg-accent hover:bg-red-800 text-white px-10 py-5 w-full sm:w-auto rounded-sm font-bold transition-colors duration-300 uppercase tracking-widest shadow-xl hover:shadow-2xl hover:-translate-y-1 transform"
                        >
                            Enroll Today
                        </a>
                        <a
                            href="tel:+15551234567"
                            className="bg-transparent border-2 border-white hover:bg-white hover:text-primary text-white px-10 py-5 w-full sm:w-auto rounded-sm font-bold transition-colors duration-300 uppercase tracking-widest shadow-xl"
                        >
                            Contact Us
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
