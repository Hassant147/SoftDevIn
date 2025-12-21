// Clients.jsx
import React, { useRef, useState } from 'react';
import Slider from "react-slick";
import { testidata } from '../export';
import { motion } from 'framer-motion';
import { FiStar, FiTrendingUp, FiShield } from 'react-icons/fi';
import SectionLabel from './SectionLabel';

// Detect low-end devices to disable heavy animations
const isLowEndDevice = typeof navigator !== 'undefined' && (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 4);

const Clients = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const sliderRef = useRef(null);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 3500,
        pauseOnHover: true,
        pauseOnFocus: true,
        pauseOnDotsHover: true,
        beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
    };

    const handleDotClick = (index) => {
        sliderRef.current.slickGoTo(index);
    };

    return (
        <section
            id="testimonials"
            className="section-container bg-gradient-to-b from-white via-slate-50 to-white text-slate-900 border-t border-slate-200"
        >
            {!isLowEndDevice && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden z-[-1]">
                    <motion.div
                        className="hidden md:block absolute w-40 h-40 rounded-full bg-primary-200 opacity-50 blur-3xl -left-10 top-20"
                        animate={{ y: [0, 20, 0], x: [0, -18, 0] }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                        className="hidden md:block absolute w-48 h-48 rounded-full bg-accent-purple/40 opacity-50 blur-3xl right-0 bottom-10"
                        animate={{ y: [0, -20, 0], x: [0, 18, 0] }}
                        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </div>
            )}

            <div className="content-container space-y-10">
                <div className="max-w-3xl space-y-4">
                    <SectionLabel>Testimonials</SectionLabel>
                    <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 leading-tight">
                        The partners who trust us to ship critical software
                    </h2>
                    <p className="text-lg text-slate-600">
                        Product leaders, CTOs, and founders rely on our teams for resilient architecture, transparent delivery, and measurable outcomes.
                    </p>
                    <div className="grid sm:grid-cols-3 gap-3">
                        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center">
                                <FiStar />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-900">NPS 72</p>
                                <p className="text-xs text-slate-500">Client satisfaction</p>
                            </div>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center">
                                <FiTrendingUp />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-900">4.6x ROI</p>
                                <p className="text-xs text-slate-500">Avg. engagement uplift</p>
                            </div>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center">
                                <FiShield />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-900">99.99%</p>
                                <p className="text-xs text-slate-500">Uptime targets met</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div
                    data-aos="zoom-in"
                    data-aos-delay="200"
                    className="relative"
                >
                    <div className="absolute -inset-4 bg-gradient-to-br from-primary-200/50 via-white to-accent-purple/40 blur-3xl opacity-70" />
                    <div className="relative w-full max-w-4xl bg-white/95 backdrop-blur-xl rounded-3xl border border-slate-200/70 p-8 shadow-2xl shadow-primary-100/60 mx-auto">
                        <Slider ref={sliderRef} {...settings}>
                            {testidata.map((item, index) => (
                                <div key={index} className="flex flex-col gap-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                width="64"
                                                height="64"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-lg font-semibold text-slate-900">{item.name}</p>
                                            <p className="text-sm text-primary-700 font-semibold">{item.post}</p>
                                        </div>
                                    </div>
                                    <p className="text-xl text-slate-700 leading-relaxed">
                                        “{item.review}”
                                    </p>
                                </div>
                            ))}
                        </Slider>

                        <div className="flex items-center justify-between mt-6">
                            <div className="flex gap-2">
                                {testidata.map((_, idx) => (
                                    <motion.span
                                        key={idx}
                                        className="h-2 rounded-full cursor-pointer"
                                        onClick={() => handleDotClick(idx)}
                                        animate={{
                                            width: currentSlide === idx ? 22 : 10,
                                            backgroundColor: currentSlide === idx ? '#7c3aed' : 'rgba(148, 163, 184, 0.6)',
                                        }}
                                        transition={{ duration: 0.25 }}
                                    />
                                ))}
                            </div>
                            <div className="text-xs uppercase tracking-[0.14em] text-slate-500 font-semibold">
                                Partner outcomes
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Clients;
