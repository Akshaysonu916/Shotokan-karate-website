import { Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Contact() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="contact" className="py-24 bg-bg-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Get In Touch</h2>
                    <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-6">
                        Contact Us
                    </h3>
                    <p className="text-gray-600 text-lg">
                        Have questions about our programs or ready to schedule your first free trial? Fill out the form below.
                    </p>
                </div>

                <div ref={ref} className="bg-white rounded-md shadow-2xl overflow-hidden flex flex-col lg:flex-row">

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="w-full lg:w-1/2 p-8 sm:p-12"
                    >
                        <h4 className="text-2xl font-bold font-heading text-primary mb-8">Send a Message</h4>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                    <input type="text" id="name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent transition-colors" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                    <input type="tel" id="phone" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent transition-colors" placeholder="(555) 123-4567" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input type="email" id="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent transition-colors" placeholder="john@example.com" />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                                <textarea id="message" rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent transition-colors resize-none" placeholder="I'm interested in the adult program..."></textarea>
                            </div>

                            <button type="submit" className="w-full bg-primary hover:bg-gray-900 text-white px-6 py-4 rounded-sm font-bold transition-colors duration-300 flex items-center justify-center uppercase tracking-wide">
                                Send Message <Send size={18} className="ml-3" />
                            </button>
                        </form>
                    </motion.div>

                    {/* Map & Info Area */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full lg:w-1/2 bg-gray-100 relative min-h-[400px] lg:min-h-auto"
                    >
                        {/* Embedded maps placeholder (an actual iframe to generic location) */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102928.84714187063!2d139.6917064!3d35.6894875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b857628235d%3A0xcdd8aef709a2b520!2sTokyo%2C%20Japan!5e0!3m2!1sen!2sus!4v1709123456789!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: '100%' }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 grayscale contrast-125"
                        ></iframe>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
