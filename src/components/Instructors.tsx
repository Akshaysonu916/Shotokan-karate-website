import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Star } from 'lucide-react';

const instructors = [
    {
        name: 'Sensei Kenji Tanaka',
        rank: '7th Dan Black Belt',
        role: 'Chief Instructor',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2620&auto=format&fit=crop',
        experience: '35+ Years',
        certifications: ['WKF Certified Referee', 'JKA Certified Examiner'],
    },
    {
        name: 'Sensei Sarah Miller',
        rank: '5th Dan Black Belt',
        role: 'Senior Instructor',
        image: 'https://images.unsplash.com/photo-1522845015757-50bce044e5da?q=80&w=2070&auto=format&fit=crop',
        experience: '20+ Years',
        certifications: ['National Champion (Kata)', 'Youth Program Director'],
    },
    {
        name: 'Sensei David Chen',
        rank: '4th Dan Black Belt',
        role: 'Assistant Instructor',
        image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=2070&auto=format&fit=crop',
        experience: '15+ Years',
        certifications: ['Kumite Specialist', 'Sports Science BSc'],
    }
];

export default function Instructors() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="instructors" className="py-24 bg-bg-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Our Masters</h2>
                    <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-6">
                        Meet The Instructors
                    </h3>
                    <p className="text-gray-600 text-lg">
                        Train under the guidance of internationally certified and experienced martial arts masters dedicated to your personal growth.
                    </p>
                </div>

                <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {instructors.map((instructor, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: idx * 0.2 }}
                            className="bg-white rounded-md shadow-lg overflow-hidden group border border-gray-100"
                        >
                            <div className="relative h-80 overflow-hidden">
                                <div className="absolute inset-0 bg-primary/20 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                                <img
                                    src={instructor.image}
                                    alt={instructor.name}
                                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute bottom-4 right-4 z-20 bg-accent text-white px-3 py-1 rounded-sm text-sm font-bold uppercase tracking-wider">
                                    {instructor.experience}
                                </div>
                            </div>

                            <div className="p-8 relative">
                                {/* floating badge icon */}
                                <div className="absolute -top-6 right-8 w-12 h-12 bg-primary text-accent rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                                    <Star size={20} className="fill-current" />
                                </div>

                                <div className="mb-4">
                                    <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
                                        {instructor.role}
                                    </span>
                                    <h4 className="text-2xl font-bold font-heading text-primary">
                                        {instructor.name}
                                    </h4>
                                    <p className="text-gray-500 font-medium text-sm mt-1">{instructor.rank}</p>
                                </div>

                                <div className="space-y-2 mt-6">
                                    {instructor.certifications.map((cert, i) => (
                                        <div key={i} className="flex items-center text-sm text-gray-600">
                                            <Award size={16} className="text-gray-400 mr-2 flex-shrink-0" />
                                            <span>{cert}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
