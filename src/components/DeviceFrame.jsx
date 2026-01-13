import React from 'react';

// Using inline styles or standard CSS for reliability if Tailwind fails, but combining with Tailwind classes.
const DeviceFrame = ({ src, type = 'laptop', alt }) => {
    if (type === 'mobile') {
        return (
            <div className="relative mx-auto group">
                {/* iPhone 17 Frame - Titanium Finish */}
                <div className="relative bg-[#1c1c1e] rounded-[3.5rem] p-[10px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border-[6px] border-[#383838] ring-1 ring-white/10 w-full max-w-[340px]">

                    {/* Dynamic Island */}
                    <div className="absolute top-[22px] left-1/2 -translate-x-1/2 bg-black h-[28px] w-[96px] rounded-full z-30 shadow-sm flex items-center justify-center pointer-events-none">
                        <div className="w-2 h-2 rounded-full bg-[#1a1a1a] ml-[60px]"></div> {/* Camera lens reflection hint */}
                    </div>

                    {/* Screen Container */}
                    <div className="rounded-[2.8rem] overflow-hidden w-full h-auto bg-black relative border-[3px] border-black">
                        {/* Dynamic Image */}
                        <img src={src} className="w-full h-auto block object-cover" alt={alt} />

                        {/* Glass Reflection */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none rounded-[2.8rem] z-20"></div>
                    </div>

                    {/* Side Buttons (Volume/Power) - Subtle hint */}
                    <div className="absolute -left-[8px] top-[120px] w-[4px] h-[32px] bg-[#2a2a2a] rounded-l-md border-r border-[#1a1a1a]"></div>
                    <div className="absolute -left-[8px] top-[164px] w-[4px] h-[52px] bg-[#2a2a2a] rounded-l-md border-r border-[#1a1a1a]"></div>
                    <div className="absolute -right-[8px] top-[140px] w-[4px] h-[76px] bg-[#2a2a2a] rounded-r-md border-l border-[#1a1a1a]"></div>
                </div>
            </div>
        );
    }

    // Laptop style
    return (
        <div className="relative mx-auto w-full max-w-4xl">
            <div className="relative block mx-auto border-gray-800 bg-gray-800 border-[8px] rounded-t-[1rem] shadow-2xl overflow-hidden">
                <div className="bg-black aspect-video w-full relative">
                    <img src={src} className="w-full h-full object-cover" alt={alt} />
                </div>
            </div>
            <div className="relative mx-auto bg-gray-900 rounded-b-xl h-[12px] md:h-[20px] max-w-[calc(100%_+_20px)] md:max-w-[calc(100%_+_40px)] -mx-2 md:-mx-5 shadow-lg flex justify-center items-center">
                <div className="w-12 md:w-20 h-1 bg-gray-800 rounded-full inset-x-0 absolute top-0 mx-auto transform -translate-y-[1px]"></div>
            </div>
        </div>
    );
};

export default DeviceFrame;
