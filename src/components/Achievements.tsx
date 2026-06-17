import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Trophy, Medal, MapPin } from 'lucide-react';

const achievements = [
    {
        year: '1998',
        title: 'Academy Founded',
        desc: 'Shotokan Academy opens its doors in the downtown district with just 15 students.',
        icon: MapPin
    },
    {
        year: '2005',
        title: 'National Recognition',
        desc: 'Our competitive team wins the first National Championship gold medal in Team Kata.',
        icon: Medal
    },
    {
        year: '2012',
        title: 'Facility Expansion',
        desc: 'Moved to our current state-of-the-art 10,000 sq ft training center.',
        icon: MapPin
    },
    {
        year: '2020',
        title: 'World Champions',
        desc: 'Two students win gold at the WKF World Championships in Kumite.',
        icon: Trophy
    },
    {
        year: '2024',
        title: '1500+ Black Belts',
        desc: 'Celebrated the promotion of our 1500th student to the rank of Shodan (1st Dan).',
        icon: Medal
    }
];

export default function Achievements() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="achievements" className="py-24 bg-bg-primary overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Our Legacy</h2>
                    <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-6">
                        Academy Milestones
                    </h3>
                    <p className="text-gray-600">
                        A journey of continuous improvement, dedication, and championship excellence.
                    </p>
                </div>

                <div ref={ref} className="relative">
                    {/* Vertical Timeline Line */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform md:-translate-x-1/2 rounded-full hidden sm:block"></div>

                    <div className="space-y-12">
                        {achievements.map((item, idx) => {
                            const Icon = item.icon;
                            const isEven = idx % 2 === 0;

                            return (
                                <div key={idx} className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>

                                    {/* Center Dot */}
                                    <div className="absolute left-[20px] md:left-1/2 transform -translate-x-1/2 w-10 h-10 bg-primary border-4 border-white rounded-full flex items-center justify-center z-10 shadow-md hidden sm:flex">
                                        <Icon size={14} className="text-accent" />
                                    </div>

                                    <motion.div
                                        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                        animate={inView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ duration: 0.6, delay: idx * 0.2 }}
                                        className={`w-full md:w-[45%] ${isEven ? 'md:pr-10 text-left md:text-right' : 'md:pl-10 text-left'} ml-12 sm:ml-0`}
                                    >
                                        <div className="bg-white p-6 rounded-md shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                            <span className="text-3xl font-heading font-extrabold text-gray-200 block mb-2">{item.year}</span>
                                            <h4 className="text-xl font-bold font-heading text-primary mb-2 line-clamp-1">{item.title}</h4>
                                            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}
