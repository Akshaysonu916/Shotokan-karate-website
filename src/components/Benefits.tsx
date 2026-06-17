import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle2 } from 'lucide-react';

const benefits = [
    'Increased Confidence & Self-Esteem',
    'Better Focus and Concentration',
    'Improved Flexibility and Fitness',
    'Strong Discipline & Respect',
    'Leadership Skills Development',
    'Practical Self-Defense Techniques',
    'Stress Relief & Mental Clarity',
    'A Positive, Safe Environment'
];

export default function Benefits() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: (i: number) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.1, duration: 0.5 }
        }),
    };

    return (
        <section id="benefits" className="py-24 bg-bg-primary overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className="order-2 lg:order-1"
                    >
                        <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Why Train With Us</h2>
                        <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary leading-tight mb-8">
                            More Than Just<br />Kicking & Punching.
                        </h3>

                        <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                            Martial arts is a vehicle for personal development. At Shotokan Academy, the skills you learn extend far beyond the physical techniques, positively impacting every area of your daily life.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" ref={ref}>
                            {benefits.map((benefit, i) => (
                                <motion.div
                                    key={i}
                                    custom={i}
                                    variants={itemVariants}
                                    initial="hidden"
                                    animate={inView ? "visible" : "hidden"}
                                    className="flex items-start space-x-3"
                                >
                                    <CheckCircle2 className="text-accent flex-shrink-0 mt-0.5" size={20} />
                                    <span className="text-gray-700 font-medium">{benefit}</span>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <a href="#contact" className="inline-block bg-primary hover:bg-gray-900 text-white px-8 py-3 rounded-sm font-semibold transition-colors duration-300 uppercase tracking-wide text-sm">
                                Start Your Journey
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="order-1 lg:order-2 relative h-[500px] lg:h-[600px] rounded-sm overflow-hidden shadow-2xl"
                    >
                        <div className="absolute inset-0 bg-primary/20 z-10"></div>
                        <img
                            src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2070&auto=format&fit=crop"
                            alt="Martial Arts Focus"
                            className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
                        />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
