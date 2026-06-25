import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CalendarDays, Clock } from 'lucide-react';

const schedulePlans = [
    {
        program: 'Beginners',
        days: 'Monday • Wednesday • Friday',
        time: '5:30 PM – 6:30 PM'
    },
    {
        program: 'Intermediate',
        days: 'Tuesday • Thursday',
        time: '6:00 PM – 7:30 PM'
    },
    {
        program: 'Advanced',
        days: 'Saturday',
        time: '7:00 AM – 9:00 AM'
    }
];

export default function Schedule() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="schedule" className="py-24 bg-bg-primary">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Class Schedule</h2>
                    <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-6">
                        Choose the training session that best fits your schedule.
                    </h3>
                </div>

                <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {schedulePlans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: idx * 0.15 }}
                            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-1"
                        >
                            <div className="bg-primary px-6 py-4 border-b-4 border-accent">
                                <h4 className="text-white text-xl font-heading font-bold uppercase tracking-wider text-center">
                                    {plan.program}
                                </h4>
                            </div>
                            <div className="p-8 flex flex-col items-center text-center space-y-6">

                                <div>
                                    <div className="flex items-center justify-center text-gray-400 mb-2">
                                        <CalendarDays size={20} className="mr-2" />
                                        <span className="text-xs font-semibold uppercase tracking-widest">Days</span>
                                    </div>
                                    <p className="text-primary font-medium">{plan.days}</p>
                                </div>

                                <div className="w-16 h-px bg-gray-200"></div>

                                <div>
                                    <div className="flex items-center justify-center text-gray-400 mb-2">
                                        <Clock size={20} className="mr-2" />
                                        <span className="text-xs font-semibold uppercase tracking-widest">Time</span>
                                    </div>
                                    <p className="text-accent font-bold text-lg">{plan.time}</p>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
