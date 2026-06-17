import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronRight, Users, User, ShieldCheck, Trophy, Dumbbell } from 'lucide-react';

const programs = [
    {
        title: 'Kids Karate',
        icon: Users,
        ageGroup: '5-12 Years',
        description: 'A fun, structured program focusing on discipline, focus, respect, and fundamental martial arts skills.',
        features: ['Character Development', 'Anti-Bullying', 'Physical Fitness'],
    },
    {
        title: 'Teen Karate',
        icon: User,
        ageGroup: '13-17 Years',
        description: 'Empowering teens through rigorous training, emotional resilience, and practical self-defense techniques.',
        features: ['Confidence Building', 'Leadership Skills', 'Stress Relief'],
    },
    {
        title: 'Adult Karate',
        icon: Dumbbell,
        ageGroup: '18+ Years',
        description: 'Comprehensive martial arts conditioning improving flexibility, strength, and advanced self-defense.',
        features: ['Weight Management', 'Mental Focus', 'Stress Reduction'],
    },
    {
        title: 'Women\'s Self Defense',
        icon: ShieldCheck,
        ageGroup: 'All Ages',
        description: 'Practical, real-world defensive tactics specifically designed to empower women with vital survival skills.',
        features: ['Situational Awareness', 'Strike Techniques', 'Escape Tactics'],
    },
    {
        title: 'Competition Training',
        icon: Trophy,
        ageGroup: 'Selected Students',
        description: 'High-intensity elite level training focusing on sport karate, Kumite (sparring), and Kata for tournaments.',
        features: ['Advanced Combinations', 'Speed & Agility', 'Tournament Strategy'],
    },
    {
        title: 'Advanced Black Belt',
        icon: ShieldCheck,
        ageGroup: 'Brown & Black Belts',
        description: 'Mastery-level instruction dedicated to perfection of technique, teaching methodology, and weapon forms.',
        features: ['Bunkai Application', 'Instructor Certification', 'Weaponry'],
    }
];

export default function Programs() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section id="programs" className="py-24 bg-bg-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Our Offerings</h2>
                    <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-6">
                        Training Programs
                    </h3>
                    <p className="text-gray-600 text-lg">
                        We offer specialized classes tailored to different age groups and skill levels. Whether you are a beginner or an elite athlete, we have a program for you.
                    </p>
                </div>

                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {programs.map((program, idx) => {
                        const Icon = program.icon;
                        return (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className="bg-white rounded-md shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group"
                            >
                                <div className="h-2 w-full bg-gray-200 group-hover:bg-accent transition-colors duration-300"></div>
                                <div className="p-8">
                                    <div className="w-14 h-14 bg-bg-secondary text-primary group-hover:text-accent rounded-full flex items-center justify-center mb-6 transition-colors duration-300">
                                        <Icon size={28} />
                                    </div>

                                    <div className="mb-4">
                                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">
                                            {program.ageGroup}
                                        </span>
                                        <h4 className="text-2xl font-bold font-heading text-primary group-hover:text-accent transition-colors duration-300">
                                            {program.title}
                                        </h4>
                                    </div>

                                    <p className="text-gray-600 mb-6 line-clamp-3">
                                        {program.description}
                                    </p>

                                    <ul className="mb-8 space-y-2">
                                        {program.features.map((feature, i) => (
                                            <li key={i} className="flex items-center text-sm text-gray-600">
                                                <div className="w-1.5 h-1.5 rounded-full bg-accent mr-3"></div>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <a href="#contact" className="inline-flex items-center text-primary font-semibold text-sm uppercase tracking-wide group-hover:text-accent transition-colors duration-300">
                                        Learn More <ChevronRight size={16} className="ml-1" />
                                    </a>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

            </div>
        </section>
    );
}
