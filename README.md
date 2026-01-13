# Watch Guide Preview

An Apple-style landing page for Watch Guide, built with React, Vite, and Tailwind CSS.
This project features a responsive design that showcases the Watch Guide app on both desktop and mobile device frames.

## Prerequisites

You need `node` and `yarn` or `npm` installed on your machine.

## Setup & Run

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## Project Structure

-   `src/components/DeviceFrame.jsx`: Renders the Laptop or Mobile device frame with the screenshot.
-   `src/components/Section.jsx`: Reusable full-width section with scroll animations.
-   `src/components/Hero.jsx`: The main landing hero section.
-   `src/App.jsx`: Main layout using the components.
-   `src/index.css`: Global styles including Apple's font stack and animations.

## Customization

You can update the screenshots in `src/App.jsx` by modifying the `IMAGES` object.
