import React, { useEffect, useState } from 'react';
import DeviceFrame from './DeviceFrame';

const Hero = ({ image, mobileImage }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section className="relative pt-32 pb-20 overflow-hidden flex flex-col items-center justify-center min-h-screen">
            <div className={`text-center z-10 px-4 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 mb-4 tracking-tighter">
                    Watch Guide
                </h1>
                <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto font-light">
                    Your ultimate entertainment companion.
                </p>
                <div className="flex gap-4 justify-center mb-16">
                    <a href="https://web.watchguide.app" className="btn-primary px-8 py-3 text-lg hover:scale-105 transition-transform bg-blue-600 hover:bg-blue-500 text-white rounded-full">
                        Open Web App
                    </a>
                </div>
            </div>

            <div className={`relative w-full max-w-7xl px-4 transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                {/* Desktop View */}
                <div className="hidden md:flex items-end justify-center relative">
                    <div className="w-full max-w-4xl relative z-10">
                        <DeviceFrame src={image} type="laptop" alt="Watch Guide on Desktop" />
                    </div>
                </div>

                {/* Mobile View - Only visible on small screens */}
                <div className="block md:hidden">
                    <DeviceFrame src={mobileImage} type="mobile" alt="Watch Guide on Mobile" />
                </div>
            </div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        </section>
    );
};

export default Hero;
