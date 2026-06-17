import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const stats = [
    { label: 'Students Trained', value: 1500, suffix: '+' },
    { label: 'Years Experience', value: 25, suffix: '+' },
    { label: 'Black Belts Awarded', value: 300, suffix: '+' },
    { label: 'Championships', value: 50, suffix: '+' },
];

export default function About() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    return (
        <section id="about" className="py-24 bg-bg-primary relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl block"></div>
                        <img
                            src="https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=2070&auto=format&fit=crop"
                            alt="Traditional Karate Dojo"
                            className="w-full rounded-sm shadow-xl relative z-10"
                        />
                        <div className="absolute -bottom-8 -right-8 bg-white p-6 shadow-2xl z-20 border-l-4 border-accent hidden sm:block">
                            <p className="font-heading font-bold text-2xl text-primary mb-1">Since 1998</p>
                            <p className="text-sm text-gray-500 font-medium">Building Champions</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">About The Academy</h2>
                        <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary leading-tight mb-6">
                            Traditional Values.<br />Modern Training.
                        </h3>

                        <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                            At Shotokan Karate & Martial Arts Academy, we believe that true strength comes from within. Our academy is dedicated to teaching authentic Japanese Shotokan Karate, preserving its timeless principles while utilizing modern athletic training methodologies.
                        </p>
                        <p className="text-gray-600 mb-10 leading-relaxed">
                            Through rigorous physical conditioning, mental discipline, and continuous self-reflection, we empower our students to overcome their limits and achieve excellence both in the dojo and in life.
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-gray-200 pt-10">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="text-center sm:text-left">
                                    <div className="text-3xl font-heading font-extrabold text-primary mb-1">
                                        {inView ? (
                                            <CountUp end={stat.value} duration={2.5} />
                                        ) : (
                                            '0'
                                        )}
                                        <span className="text-accent">{stat.suffix}</span>
                                    </div>
                                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
