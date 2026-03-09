'use client';

import { motion, MotionValue, useTransform } from 'framer-motion';
import { Product } from '@/data/products';

interface Props {
    product: Product;
    scrollYProgress: MotionValue<number>;
}

export default function ProductTextOverlays({ product, scrollYProgress }: Props) {
    // Calculate opacities and offsets for the 4 sections
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.2, 0.25], [1, 1, 0, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.5], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.5], [100, 0, 0, -100]);

    const opacity3 = useTransform(scrollYProgress, [0.45, 0.55, 0.7, 0.75], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.45, 0.55, 0.7, 0.75], [100, 0, 0, -100]);

    const opacity4 = useTransform(scrollYProgress, [0.7, 0.8, 0.95, 1], [0, 1, 1, 0]);
    const y4 = useTransform(scrollYProgress, [0.7, 0.8, 0.95, 1], [100, 0, 0, -100]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none">
            <div className="sticky top-0 h-screen w-full pointer-events-none overflow-hidden text-center md:text-left drop-shadow-xl">
                <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute md:left-24 inset-x-4 top-[20%] md:top-1/3 max-w-lg mx-auto md:mx-0">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-4">{product.section1.title}</h1>
                    <p className="text-xl md:text-3xl font-light text-white/80">{product.section1.subtitle}</p>
                </motion.div>

                <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute md:right-24 inset-x-4 top-[25%] md:top-1/4 max-w-lg md:text-right mx-auto md:mx-0">
                    <h2 className="text-4xl md:text-6xl font-extrabold mb-4">{product.section2.title}</h2>
                    <p className="text-lg md:text-2xl font-light text-white/80">{product.section2.subtitle}</p>
                </motion.div>

                <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute md:left-24 inset-x-4 bottom-[20%] md:bottom-1/4 max-w-lg mx-auto md:mx-0">
                    <h2 className="text-4xl md:text-6xl font-extrabold mb-4">{product.section3.title}</h2>
                    <p className="text-lg md:text-2xl font-light text-white/80">{product.section3.subtitle}</p>
                </motion.div>

                <motion.div style={{ opacity: opacity4, y: y4 }} className="absolute inset-x-0 bottom-[10%] flex flex-col items-center justify-center text-center px-4">
                    <h2 className="text-4xl md:text-6xl font-extrabold mb-2">{product.section4.title}</h2>
                    <p className="text-lg md:text-2xl font-light text-white/80">{product.section4.subtitle}</p>
                </motion.div>
            </div>
        </div>
    );
}
