import React from 'react';
import Hero from './components/Hero';
import Section from './components/Section';

// Image Assets
const IMAGES = {
    computer: {
        home: 'https://i.postimg.cc/BZH6739v/Screenshot_2026_01_13_at_10_08_02.png',
        title: 'https://i.postimg.cc/bvhLbph1/Screenshot-2026-01-13-at-10-19-28.png',
        search: 'https://i.postimg.cc/J4XFS1RR/Screenshot-2026-01-13-at-10-22-02.png',
        more: 'https://i.postimg.cc/MK1sddY1/Screenshot-2026-01-13-at-10-22-49.png',
        filmography: 'https://i.postimg.cc/WpwF8ZkG/Screenshot-2026-01-13-at-10-24-40.png'
    },
    mobile: {
        home: 'https://i.postimg.cc/KY9F4Zk4/IMG_0301.jpg',
        title: 'https://i.postimg.cc/fbHZkwtL/IMG_0302.jpg',
        search: 'https://i.postimg.cc/YSXkjpGt/IMG_0303.jpg',
        more: 'https://i.postimg.cc/Xv23XVG7/IMG_0304.jpg',
        filmography: 'https://i.postimg.cc/7LBDbxGz/IMG_0305.jpg'
    }
};

function App() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Navigation Placeholder */}
            <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 h-12 flex items-center justify-center">
                <span className="font-semibold text-sm">Watch Guide</span>
            </nav>

            <Hero image={IMAGES.computer.home} mobileImage={IMAGES.mobile.home} />

            {/* Discovery Section - Home */}
            <Section
                title="Discover."
                subtitle="Find what to watch next, instantly."
                description="Personalized recommendations and trending lists tailored just for you."
                image={IMAGES.computer.home}
                mobileImage={IMAGES.mobile.home}
                align="left"
                theme="dark"
            />

            {/* Search Section */}
            <Section
                title="Search."
                subtitle="Everything you love, in one place."
                description="Search across all your streaming services to find movies, shows, and people."
                image={IMAGES.computer.search}
                mobileImage={IMAGES.mobile.search}
                align="right"
                theme="light" // Visual variance
            />

            {/* Title Page Section */}
            <Section
                title="Details."
                subtitle="Deep dive into every story."
                description="Get cast info, ratings, plots, and streaming availability at a glance."
                image={IMAGES.computer.title}
                mobileImage={IMAGES.mobile.title}
                align="left"
                theme="dark"
            />

            {/* Filmography Section */}
            <Section
                title="Filmography."
                subtitle="Follow the stars."
                description="Explore the complete works of your favorite actors and directors."
                image={IMAGES.computer.filmography}
                mobileImage={IMAGES.mobile.filmography}
                align="right"
                theme="dark"
            />

            {/* More Section */}
            <Section
                title="And more."
                subtitle="Track your journey."
                description="Keep a watchlist, mark what you've seen, and manage your profile."
                image={IMAGES.computer.more}
                mobileImage={IMAGES.mobile.more}
                align="center"
                theme="dark"
            />

            <footer className="py-20 text-center text-gray-500 text-sm">
                <p>&copy; 2026 Watch Guide. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
