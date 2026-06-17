import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
    {
        name: 'Michael R.',
        role: 'Adult Student',
        text: 'Training here has completely transformed my life. The physical conditioning is intense, but the mental clarity and discipline I have gained are invaluable.',
        rating: 5,
    },
    {
        name: 'Sarah J.',
        role: 'Parent',
        text: 'I enrolled my son two years ago, and the change has been incredible. His focus in school has improved, and he has developed a deep sense of respect.',
        rating: 5,
    },
    {
        name: 'David L.',
        role: 'Advanced Competitor',
        text: 'The tournament training program is world-class. The instructors push you to your limits while ensuring excellent technique and sportsmanship.',
        rating: 5,
    },
    {
        name: 'Emma W.',
        role: 'Women\'s Self Defense',
        text: 'Feeling empowered and safe was my goal, and the self-defense classes exceeded my expectations. I now walk with confidence.',
        rating: 5,
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-bg-secondary overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">Student Stories</h2>
                    <h3 className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-6">
                        Hear From Our Community
                    </h3>
                </div>

                <div className="relative">
                    <Quote className="absolute -top-10 left-4 sm:-left-10 text-gray-200 w-32 h-32 rotate-180 z-0" />

                    <Swiper
                        modules={[Autoplay, Pagination]}
                        spaceBetween={30}
                        slidesPerView={1}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        pagination={{ clickable: true, bulletClass: 'swiper-pagination-bullet !bg-gray-400', bulletActiveClass: 'swiper-pagination-bullet-active !bg-accent' }}
                        className="pb-16 relative z-10"
                    >
                        {testimonials.map((testimonial, idx) => (
                            <SwiperSlide key={idx} className="h-auto">
                                <div className="bg-white p-8 rounded-md shadow-md border border-gray-100 h-full flex flex-col relative group hover:shadow-xl transition-shadow duration-300">
                                    <div className="flex space-x-1 mb-6">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>

                                    <p className="text-gray-600 mb-8 flex-grow leading-relaxed italic border-l-2 border-accent pl-4">
                                        "{testimonial.text}"
                                    </p>

                                    <div className="mt-auto pt-4 border-t border-gray-100">
                                        <p className="font-heading font-bold text-primary text-lg">{testimonial.name}</p>
                                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{testimonial.role}</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

            </div>
        </section>
    );
}
