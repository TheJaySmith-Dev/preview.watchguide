import React, { useRef } from 'react';
import DeviceFrame from './DeviceFrame';

// Note: I'm not installing framer-motion to keep dependencies low since I can't npm install. 
// I will implement a simple IntersectionObserver hook or just CSS animations.

const useOnScreen = (options) => {
    const ref = useRef(null);
    const [visible, setVisible] = React.useState(false);

    React.useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setVisible(true);
        }, options);
        if (ref.current) observer.observe(ref.current);
        return () => {
            if (ref.current) observer.unobserve(ref.current);
        }
    }, [ref, options]);

    return [ref, visible];
}

const Section = ({ title, subtitle, description, image, mobileImage, align = 'left', theme = 'dark' }) => {
    const [ref, isVisible] = useOnScreen({ threshold: 0.2 });

    const isDark = theme === 'dark';
    const bgColor = isDark ? 'bg-black' : 'bg-gray-50';
    const textColor = isDark ? 'text-white' : 'text-gray-900';
    const subTextColor = isDark ? 'text-gray-400' : 'text-gray-500';

    return (
        <section
            ref={ref}
            className={`py-24 md:py-32 px-4 md:px-8 overflow-hidden transition-colors duration-500 ${bgColor} ${textColor}`}
        >
            <div className="container mx-auto">
                <div className={`flex flex-col md:flex-row items-center gap-12 md:gap-20 ${align === 'right' ? 'md:flex-row-reverse' : ''} ${align === 'center' ? 'md:flex-col text-center' : ''}`}>

                    {/* Text Content */}
                    <div className={`flex-1 space-y-4 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
                            {title} <br />
                            <span className={`${subTextColor}`}>{subtitle}</span>
                        </h2>
                        <p className={`text-lg md:text-xl leading-relaxed max-w-lg ${align === 'center' ? 'mx-auto' : ''} ${subTextColor}`}>
                            {description}
                        </p>
                    </div>

                    {/* Image Content */}
                    <div className={`flex-1 w-full flex justify-center transition-all duration-1000 delay-200 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                        {/* Desktop View */}
                        <div className="hidden md:flex items-end justify-center w-full relative">
                            <div className="w-full relative z-10">
                                <DeviceFrame src={image} type="laptop" alt={title} />
                            </div>
                        </div>

                        {/* Mobile View */}
                        <div className="block md:hidden w-full">
                            <DeviceFrame src={mobileImage} type="mobile" alt={title} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Section;
