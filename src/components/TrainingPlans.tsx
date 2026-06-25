import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check } from 'lucide-react';

const plans = [
    {
        name: '1 Month',
        price: '₹99',
        period: '/ month',
        description: 'Perfect for beginners starting their journey.',
        features: [
            'Karate Training',
            'Basic Fitness',
            'Self Defense',
            'Weekly Practice'
        ],
        cta: 'Enroll Now',
        featured: false,
    },
    {
        name: '3 Months',
        price: '₹249',
        period: '/ quarter',
        description: 'Accelerate your progress and prepare for grading.',
        features: [
            'Everything in 1 Month',
            'Belt Preparation',
            'Advanced Techniques',
            'Performance Assessment'
        ],
        cta: 'Join Today',
        featured: true,
        tag: 'Enroll Now'
    },
    {
        name: '1 Year',
        price: '₹899',
        period: '/ year',
        description: 'Ultimate commitment for serious practitioners.',
        features: [
            'Unlimited Training',
            'Belt Progression',
            'Tournament Preparation',
            'Instructor Guidance',
            'Academy Events'
        ],
        cta: 'Enroll Now',
        featured: false,
    }
];

export default function TrainingPlans() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="plans" className="py-24 bg-bg-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Training Plans</h2>
                    <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-6">
                        Choose the membership plan that matches your training goals.
                    </h3>
                </div>

                <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: idx * 0.15 }}
                            className={`relative flex flex-col p-8 bg-white rounded-md transition-all duration-300 hover:scale-105 hover:shadow-2xl ${plan.featured
                                    ? 'border-2 border-accent shadow-xl transform md:-translate-y-4'
                                    : 'border border-gray-100 shadow-md'
                                }`}
                        >
                            {plan.featured && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                    <span className="bg-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                        {plan.tag}
                                    </span>
                                </div>
                            )}

                            <div className="text-center mb-8">
                                <h4 className="text-xl font-heading font-bold text-primary mb-2">{plan.name}</h4>
                                <p className="text-gray-500 text-sm mb-6 h-10">{plan.description}</p>
                                <div className="flex items-end justify-center">
                                    <span className="text-4xl font-extrabold text-primary">{plan.price}</span>
                                    <span className="text-gray-500 ml-2 mb-1 font-medium">{plan.period}</span>
                                </div>
                            </div>

                            <div className="flex-1">
                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start">
                                            <Check size={18} className="text-accent mr-3 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <a
                                href="#contact"
                                className={`block w-full py-4 text-center rounded-sm font-semibold transition-colors duration-300 uppercase tracking-wide text-sm ${plan.featured
                                        ? 'bg-accent text-white hover:bg-red-800'
                                        : 'bg-primary text-white hover:bg-gray-900'
                                    }`}
                            >
                                {plan.cta}
                            </a>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
