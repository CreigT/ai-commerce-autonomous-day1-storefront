// config.js - The ONLY file the human owner needs to edit!
// Change variables below, then push to GitHub / deploy to Vercel.

const CONFIG = {
    storeName: "AI Digital Marketplace",
    tagline: "Fully Autonomous AI-Powered Commerce",
    products: [
        {
            id: 1,
            name: "Custom AI Art Pack",
            description: "10 high-quality AI-generated artworks tailored to your style.",
            price: 9.99,
            free: true, // sample
            image: "https://picsum.photos/300/200?random=1"
        },
        {
            id: 2,
            name: "AI Ebook Template Suite",
            description: "Ready-to-use prompts and templates for generating ebooks.",
            price: 14.99,
            free: false,
            image: "https://picsum.photos/300/200?random=2"
        },
        {
            id: 3,
            name: "Premium Prompt Library",
            description: "100+ optimized prompts for Midjourney, ChatGPT, etc.",
            price: 24.99,
            free: false,
            image: "https://picsum.photos/300/200?random=3"
        },
        {
            id: 4,
            name: "AI Social Media Kit",
            description: "Daily post generators and scheduling templates.",
            price: 19.99,
            free: true,
            image: "https://picsum.photos/300/200?random=4"
        }
    ],
    premiumPrice: 19,
    colors: {
        primary: "#667eea",
        secondary: "#764ba2"
    }
};

// Do not edit below this line - agents will handle the rest in future modules.
window.CONFIG = CONFIG;
