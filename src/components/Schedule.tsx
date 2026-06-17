import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';

const scheduleData = {
    Kids: [
        { day: 'Monday', time: '4:00 PM - 5:00 PM', class: 'Beginners (White/Yellow)' },
        { day: 'Wednesday', time: '4:00 PM - 5:00 PM', class: 'Beginners (White/Yellow)' },
        { day: 'Tuesday', time: '5:00 PM - 6:00 PM', class: 'Advanced (Orange+)' },
        { day: 'Thursday', time: '5:00 PM - 6:00 PM', class: 'Advanced (Orange+)' },
        { day: 'Saturday', time: '9:00 AM - 10:00 AM', class: 'All Levels' },
    ],
    Teens: [
        { day: 'Monday', time: '6:00 PM - 7:30 PM', class: 'All Levels' },
        { day: 'Wednesday', time: '6:00 PM - 7:30 PM', class: 'All Levels' },
        { day: 'Friday', time: '5:00 PM - 6:30 PM', class: 'Sparring / Kumite' },
        { day: 'Saturday', time: '10:30 AM - 12:00 PM', class: 'Kata Focus' },
    ],
    Adults: [
        { day: 'Tuesday', time: '7:00 PM - 8:30 PM', class: 'All Levels' },
        { day: 'Thursday', time: '7:00 PM - 8:30 PM', class: 'All Levels' },
        { day: 'Friday', time: '6:30 PM - 8:00 PM', class: 'Advanced Training' },
        { day: 'Saturday', time: '12:30 PM - 2:00 PM', class: 'Open Mat / Self Defense' },
    ]
};

type TabStr = keyof typeof scheduleData;

export default function Schedule() {
    const [activeTab, setActiveTab] = useState<TabStr>('Kids');
    const tabs: TabStr[] = ['Kids', 'Teens', 'Adults'];

    return (
        <section id="schedule" className="py-24 bg-bg-primary">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-12">
                    <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Plan Your Week</h2>
                    <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-6">
                        Class Schedule
                    </h3>
                    <p className="text-gray-600">
                        Find the perfect time to train. Our schedule is designed to accommodate students of all ages and levels.
                    </p>
                </div>

                {/* Custom Tabs */}
                <div className="flex justify-center mb-8">
                    <div className="bg-gray-100 p-1 rounded-sm inline-flex">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-8 py-3 rounded-sm font-semibold text-sm transition-all duration-300 uppercase tracking-wide ${activeTab === tab
                                        ? 'bg-primary text-white shadow-md'
                                        : 'text-gray-600 hover:text-primary hover:bg-gray-200'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Schedule Table */}
                <div className="bg-white rounded-md shadow-xl border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-primary text-white">
                                    <th className="py-4 px-6 font-heading font-bold uppercase text-sm w-1/3">Day</th>
                                    <th className="py-4 px-6 font-heading font-bold uppercase text-sm w-1/3">Time</th>
                                    <th className="py-4 px-6 font-heading font-bold uppercase text-sm w-1/3">Class</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 relative">
                                <AnimatePresence mode="wait">
                                    <motion.tr
                                        key={activeTab + "-group"}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                        className="contents"
                                    >
                                        {scheduleData[activeTab].map((session, idx) => (
                                            <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                                <td className="py-4 px-6 text-gray-800 font-semibold border-b border-gray-100">
                                                    <div className="flex items-center">
                                                        <Calendar size={16} className="text-accent mr-3" />
                                                        {session.day}
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-gray-600 border-b border-gray-100">
                                                    <div className="flex items-center">
                                                        <Clock size={16} className="text-gray-400 mr-3" />
                                                        {session.time}
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-primary font-medium border-b border-gray-100">
                                                    {session.class}
                                                </td>
                                            </tr>
                                        ))}
                                    </motion.tr>
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </section>
    );
}
