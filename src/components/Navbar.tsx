import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Class Schedule', href: '#schedule' },
    { name: 'Training Plans', href: '#plans' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-primary/95 backdrop-blur-sm shadow-lg py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">

                    <div className="flex-shrink-0 flex items-center">
                        <a href="#home" className="flex items-center space-x-3 group text-white">
                            <img
                                src="/logo.png"
                                alt="Academy Logo"
                                loading="lazy"
                                className="h-[56px] lg:h-[72px] w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="flex flex-col justify-center leading-none">
                                <span className="font-heading font-bold text-xl lg:text-2xl leading-none mb-1">SHOTOKAN KARATE</span>
                                <span className="font-medium text-sm lg:text-base leading-none text-gray-200 mb-1">MARTIAL ARTS ACADEMY</span>
                                <span className="text-accent text-[10px] lg:text-xs font-bold tracking-widest uppercase leading-none">SKIF INDIA</span>
                            </div>
                        </a>
                    </div>

                    <div className="hidden md:flex flex-1 justify-center">
                        <div className="flex space-x-8">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:flex items-center">
                        <a
                            href="#contact"
                            className="bg-accent hover:bg-red-800 text-white px-6 py-2 rounded-sm font-medium transition-colors duration-300 uppercase tracking-wide"
                        >
                            Join Now
                        </a>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-white hover:text-gray-300 focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-primary/95 backdrop-blur-md absolute top-full left-0 w-full shadow-lg border-t border-gray-800">
                    <div className="px-4 pt-2 pb-6 space-y-1">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block w-full text-center mt-4 bg-accent hover:bg-red-800 text-white px-6 py-3 rounded-sm font-medium transition-colors duration-300"
                        >
                            Join Now
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
