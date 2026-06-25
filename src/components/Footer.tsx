import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-primary text-white pt-16 pb-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    <div className="space-y-4">
                        <a href="#home" className="text-2xl font-heading font-extrabold text-white block">
                            SHOTOKAN
                            <span className="text-accent block text-xs tracking-widest uppercase">Academy</span>
                        </a>
                        <p className="text-gray-400 text-sm leading-relaxed mt-4">
                            Building discipline, confidence, and mastery through traditional Shotokan Karate values combined with modern training techniques.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Youtube size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-heading font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {[
                                { name: 'Home', href: '#home' },
                                { name: 'About', href: '#about' },
                                { name: 'Class Schedule', href: '#schedule' },
                                { name: 'Training Plans', href: '#plans' },
                                { name: 'Gallery', href: '#gallery' },
                                { name: 'Contact', href: '#contact' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-heading font-bold mb-6">Training Plans</h3>
                        <ul className="space-y-3">
                            {['1 Month Membership', '3 Months (Popular)', '1 Year Elite'].map((prog) => (
                                <li key={prog}>
                                    <a href="#plans" className="text-gray-400 hover:text-white transition-colors text-sm">
                                        {prog}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-heading font-bold mb-6">Contact Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin size={20} className="text-accent mr-3 mt-1 flex-shrink-0" />
                                <span className="text-gray-400 text-sm leading-relaxed">
                                    123 Martial Arts Way,<br />
                                    Dojo District, ST 12345
                                </span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={20} className="text-accent mr-3 flex-shrink-0" />
                                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={20} className="text-accent mr-3 flex-shrink-0" />
                                <span className="text-gray-400 text-sm">info@shotokanacademy.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Shotokan Karate & Martial Arts Academy. All rights reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
