# Accredian - Enterprise Landing Page

A high-performance, mobile-first enterprise landing page built for **Accredian** using Next.js and Tailwind CSS. This project features premium aesthetics, interactive carousels, a comprehensive enquiry system, and seamless navigation.

## 🚀 Setup Instructions

Follow these steps to get the project running locally:

### 1. Prerequisites
- Ensure you have **Node.js** (v18+) installed.
- Ensure you have **npm** installed.

### 2. Installation
Clone the repository and install dependencies:
```bash
cd accredian
npm install
```

### 3. Environment Configuration
Create a `.env.local` file in the root directory and add your Nodemailer credentials:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
RECEIVER_EMAIL=admin-email@gmail.com
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🛠 Approach Taken

The development followed a **Mobile-First/Responsive-First** methodology:
1.  **Component Architecture**: Broken down the landing page into reusable atomic components (`Navbar`, `Hero`, `Testimonials`, etc.) for easier maintenance and testing.
2.  **Tailwind Utility Patterns**: Utilized `max-md:` and `md:` prefixes extensively to ensure that layout shifts between desktop and mobile were fluid rather than jarring.
3.  **Client-Side Interactivity**: Used React hooks (`useState`, `useRef`, `useEffect`) to build native-feeling mobile experiences like touch-synchronized carousels and smooth scroll tracking.
4.  **Asset Optimization**: Leveraged `next/image` for automatic image resizing and lazy loading, specifically implementing conditional image swapping for mobile-specific SVGs.

---

## 🤖 AI Usage Explanation (Antigravity)

This project was built in collaboration with **Antigravity**, a powerful AI coding assistant. Here is how the AI was utilized:

### How Antigravity was used:
- **Pair Programming**: Antigravity assisted in generating complex Tailwind configurations and React state logic for the carousels.
- **Asset Generation**: Used `generate_image` tools to create high-fidelity placeholder assets (like the corporate meeting image in the modal) to match the brand aesthetic.
- **Backend Integration**: Antigravity generated the entire Next.js API route and Nodemailer logic for the enquiry form in one pass based on the provided credentials.
- **Debugging & Polish**: Provided real-time fixes for SVG rendering issues and z-index bug detection during the modal implementation.

### Time Allocation:
- **Fastest Phase (Building)**: The initial structural layout and standard desktop sections (Hero, Stats, Footer) were built extremely quickly thanks to AI-generated boilerplate and immediate CSS utility application.
- **Most Time Consuming (Improving)**:
    - **Synchronized Carousels**: Fine-tuning the `Course Segmentation` and `Testimonials` to perfectly sync pagination dots with manual scroll/swipe movements took the most iterative effort.
    - **Mobile Refinement**: Ensuring the "Domain Expertise" grid and "Delivery Strategy" cards looked pixel-perfect across different mobile breakpoints (375px to 640px) required significant manual oversight and testing.
    - **Modal Logic**: Integrating the global state to trigger the `EnquireModal` from multiple disparate components (Navbar, Hero, Footer) while maintaining smooth transitions.

---

## ✨ Features
- **Smooth Navigation**: `react-scroll` integrated for seamless sectional jumps.
- **Interactive Forms**: Full enquiry system with direct email delivery via Nodemailer.
- **Dynamic Theming**: Mobile-specific dark mode footer.
- **Asset Swapping**: Intelligent SVG switching based on screen width.
