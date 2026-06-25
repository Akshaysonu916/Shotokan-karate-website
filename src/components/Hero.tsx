import { motion } from 'framer-motion';
import { Award, Shield, Target, Trophy, Calendar } from 'lucide-react';

const badges = [
    { icon: Shield, text: 'Self Defense' },
    { icon: Award, text: 'Certified Instructors' },
    { icon: Target, text: 'Belt Progression' },
    { icon: Trophy, text: 'Tournament Training' },
];

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen pt-32 pb-16 flex items-center bg-primary overflow-hidden">
            {/* Background Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-primary/95 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2620&auto=format&fit=crop"
                    alt="Martial arts background"
                    className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-[3000ms]"
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-white space-y-8 mt-8 lg:mt-0"
                    >
                        <div className="inline-block">
                            <span className="text-accent font-semibold tracking-wider uppercase text-sm border-b-2 border-accent pb-1">
                                The Path to Mastery
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-extrabold leading-[1.1]">
                            Shotokan Karate<br />
                            <span className="text-[0.85em] text-gray-300">Martial Arts Academy</span><br />
                            <span className="text-accent">
                                SKIF INDIA
                            </span>
                        </h1>

                        <div className="inline-flex items-center space-x-2 bg-gray-900 border border-accent rounded-full px-4 py-1.5 text-white shadow-lg">
                            <Calendar size={16} className="text-accent" />
                            <span className="text-sm font-semibold tracking-wide">Established Since 2001</span>
                        </div>

                        <p className="text-xl text-gray-300 max-w-lg leading-relaxed">
                            Professional Shotokan Karate Training for Children, Teens, and Adults.
                            Discover your true strength in a traditional and focused environment.
                        </p>

                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                            <a
                                href="#contact"
                                className="bg-accent hover:bg-red-800 text-white px-8 py-4 text-center rounded-sm font-semibold transition-colors duration-300 uppercase tracking-wide text-sm flex items-center justify-center"
                            >
                                Book Free Trial
                            </a>
                            <a
                                href="#programs"
                                className="bg-transparent border border-white hover:bg-white hover:text-primary text-white px-8 py-4 text-center rounded-sm font-semibold transition-colors duration-300 uppercase tracking-wide text-sm flex items-center justify-center"
                            >
                                Explore Programs
                            </a>
                        </div>

                        {/* Badges */}
                        <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-800">
                            {badges.map((badge, idx) => {
                                const Icon = badge.icon;
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 + idx * 0.1, duration: 0.5 }}
                                        className="flex items-center space-x-3"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                                            <Icon size={18} className="text-accent" />
                                        </div>
                                        <span className="text-sm font-medium text-gray-300">{badge.text}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="relative lg:h-[600px] flex items-center justify-center hidden lg:flex"
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="relative w-full h-full max-w-lg"
                        >
                            <div className="absolute inset-0 bg-accent/20 transform blur-3xl rounded-full"></div>
                            <img
                                src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2070&auto=format&fit=crop"
                                alt="Karate master"
                                className="relative z-10 w-full h-full object-cover rounded-sm shadow-2xl border-4 border-gray-800"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
