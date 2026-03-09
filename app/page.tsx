'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { products } from '@/data/products';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductBottleScroll from '@/components/ProductBottleScroll';

export default function Home() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Scroll to top on product change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentIndex]);

    // Update background styling globally
    useEffect(() => {
        document.documentElement.style.setProperty('--product-gradient', products[currentIndex].gradient);
    }, [currentIndex]);

    const nextProduct = () => setCurrentIndex((prev) => (prev + 1) % products.length);
    const prevProduct = () => setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);

    const currentProduct = products[currentIndex];

    return (
        <main className="min-h-screen">
            <Navbar />

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentProduct.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                    {/* Scroll Experience */}
                    <ProductBottleScroll product={currentProduct} />

                    {/* Details Section */}
                    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10 bg-transparent">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32"
                        >
                            <div>
                                <h3 className="text-4xl md:text-5xl font-extrabold mb-6 ">{currentProduct.detailsSection.title}</h3>
                                <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
                                    {currentProduct.detailsSection.description}
                                </p>
                                <div className="grid grid-cols-3 gap-6 mt-12">
                                    {currentProduct.stats.map((stat, i) => (
                                        <div key={i} className="border-l border-white/20 pl-4 py-2">
                                            <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-white/50">{stat.val}</p>
                                            <p className="text-sm text-white/60 uppercase tracking-wider mt-1">{stat.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white/5 rounded-3xl p-8 backdrop-blur-md border border-white/10 aspect-square flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50"></div>
                                <div className="text-8xl font-black text-white/10 transform rotate-[-15deg] group-hover:scale-110 transition-transform duration-700">
                                    {currentProduct.name.split(' ')[0].toUpperCase()}
                                </div>
                            </div>
                        </motion.div>

                        {/* Freshness Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32"
                        >
                            <div className="order-2 md:order-1 bg-white/5 rounded-3xl p-8 backdrop-blur-md border border-white/10 aspect-square flex flex-col items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-bl from-white/5 to-transparent opacity-50"></div>
                                <div className="text-center z-10">
                                    <p className="text-9xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-white/20 mb-4 ">100%</p>
                                    <p className="text-2xl font-light tracking-widest text-white/80">PURE NATURE</p>
                                </div>
                            </div>
                            <div className="order-1 md:order-2">
                                <h3 className="text-4xl md:text-5xl font-extrabold mb-6 ">{currentProduct.freshnessSection.title}</h3>
                                <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light mb-8">
                                    {currentProduct.freshnessSection.description}
                                </p>
                                <ul className="space-y-4">
                                    {currentProduct.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3 text-lg">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400">
                                                <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>

                        {/* Buy Now Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto mb-32"
                        >
                            <h3 className="text-5xl font-black mb-6">Experience {currentProduct.name}</h3>
                            <div className="flex justify-center items-end gap-2 mb-10">
                                <span className="text-6xl font-extrabold">{currentProduct.buyNowSection.price}</span>
                                <span className="text-xl text-white/60 mb-2">{currentProduct.buyNowSection.unit}</span>
                            </div>

                            <div className="flex flex-wrap justify-center gap-4 mb-12">
                                {currentProduct.buyNowSection.processingParams.map((param, i) => (
                                    <span key={i} className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium border border-white/5">
                                        {param}
                                    </span>
                                ))}
                            </div>

                            <button className="w-full md:w-auto px-12 py-5 bg-white text-black text-xl font-bold rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300">
                                Add to Cart
                            </button>

                            <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                                <div>
                                    <h4 className="font-semibold mb-2">Delivery</h4>
                                    <p className="text-sm text-white/60">{currentProduct.buyNowSection.deliveryPromise}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-2">Returns</h4>
                                    <p className="text-sm text-white/60">{currentProduct.buyNowSection.returnPolicy}</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Next Flavor Button */}
                        <div className="flex justify-center pb-24">
                            <button
                                onClick={nextProduct}
                                className="group relative px-12 py-8 bg-white/5 hover:bg-white/10 border border-white/10 rounded-3xl transition-all duration-300 overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <span className="relative z-10 flex flex-col items-center">
                                    <span className="text-sm text-white/60 uppercase tracking-widest mb-2">Continue the journey</span>
                                    <span className="text-3xl font-extrabold">Next Flavor</span>
                                </span>
                            </button>
                        </div>
                    </section>
                </motion.div>
            </AnimatePresence>

            <Footer />

            {/* Navigation Overlays */}
            <div className="fixed inset-y-0 left-4 flex items-center z-40 pointer-events-none">
                <button
                    onClick={prevProduct}
                    className="w-12 h-12 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white pointer-events-auto transition-colors"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                </button>
            </div>
            <div className="fixed inset-y-0 right-4 flex items-center z-40 pointer-events-none">
                <button
                    onClick={nextProduct}
                    className="w-12 h-12 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white pointer-events-auto transition-colors"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </button>
            </div>

            <div className="fixed bottom-6 inset-x-0 flex justify-center z-40 pointer-events-none">
                <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex gap-6 pointer-events-auto shadow-2xl">
                    {products.map((p, idx) => (
                        <button
                            key={p.id}
                            onClick={() => setCurrentIndex(idx)}
                            className={`text-sm font-semibold transition-all duration-300 relative ${currentIndex === idx ? 'text-white' : 'text-white/40 hover:text-white/80'}`}
                        >
                            {p.name.split(' ')[0]}
                            {currentIndex === idx && (
                                <motion.div
                                    layoutId="activePill"
                                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white"
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </main>
    );
}
