'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useScroll } from 'framer-motion';
import { Product } from '@/data/products';
import ProductTextOverlays from '@/components/ProductTextOverlays';

interface Props {
    product: Product;
}

export default function ProductBottleScroll({ product }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const frameCount = 120;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Preload images
    useEffect(() => {
        let isCancelled = false;
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = `${product.folderPath}/${i}.webp`;
            img.onload = () => {
                if (isCancelled) return;
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImages(loadedImages);
                }
            };
            loadedImages.push(img);
        }

        return () => { isCancelled = true; setImages([]); };
    }, [product]);

    // Handle resizing and initial draw
    useEffect(() => {
        if (images.length === 0 || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth * window.devicePixelRatio;
            canvas.height = window.innerHeight * window.devicePixelRatio;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;

            drawFrame(Math.floor(scrollYProgress.get() * (frameCount - 1)));
        };

        const drawFrame = (frameIndex: number) => {
            const currentCtx = canvas.getContext('2d');
            if (!currentCtx || frameIndex < 0 || frameIndex >= images.length) return;

            requestAnimationFrame(() => {
                currentCtx.clearRect(0, 0, canvas.width, canvas.height);
                const img = images[frameIndex];
                const hRatio = canvas.width / img.width;
                const vRatio = canvas.height / img.height;
                const ratio = Math.max(hRatio, vRatio); // Use 'cover' instead of 'contain'
                const centerShift_x = (canvas.width - img.width * ratio) / 2;
                const centerShift_y = (canvas.height - img.height * ratio) / 2;
                currentCtx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
            });
        };

        const unsubscribe = scrollYProgress.on("change", (latest) => {
            const frameIndex = Math.min(
                frameCount - 1,
                Math.max(0, Math.floor(latest * (frameCount - 1)))
            );
            drawFrame(frameIndex);
        });

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            unsubscribe();
        };
    }, [images, scrollYProgress]);

    return (
        <div ref={containerRef} className="h-[500vh] relative w-full">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none z-0">
                <canvas ref={canvasRef} className="max-w-full max-h-full" />
            </div>
            <ProductTextOverlays product={product} scrollYProgress={scrollYProgress} />
        </div>
    );
}
