import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ZoomIn } from 'lucide-react';

const galleryItems = [
    { img: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2070&auto=format&fit=crop', category: 'Training' },
    { img: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=2070&auto=format&fit=crop', category: 'Kata' },
    { img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2620&auto=format&fit=crop', category: 'Tournament' },
    { img: 'https://images.unsplash.com/photo-1522845015757-50bce044e5da?q=80&w=2070&auto=format&fit=crop', category: 'Kumite' },
    { img: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2070&auto=format&fit=crop', category: 'Belt Ceremony' },
    { img: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=2070&auto=format&fit=crop', category: 'Kids Class' }
];

export default function Gallery() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="gallery" className="py-24 bg-bg-primary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Our Facility</h2>
                    <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-6">
                        Academy Gallery
                    </h3>
                    <p className="text-gray-600 text-lg">
                        Glimpses into our training sessions, tournaments, and the community that drives our success.
                    </p>
                </div>

                <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {galleryItems.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="relative aspect-square overflow-hidden group rounded-sm cursor-pointer"
                        >
                            <img
                                src={item.img}
                                alt={item.category}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                                <ZoomIn size={32} className="text-white mb-3" />
                                <span className="text-white font-heading font-bold text-lg tracking-wider uppercase">
                                    {item.category}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
