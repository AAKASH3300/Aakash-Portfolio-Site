# Portfolio Website

A modern, high-performance personal portfolio website built with [Next.js 14](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), and [Framer Motion](https://www.framer.com/motion/).

## Features

- **🎨 Modern Design**: "Forest/Nature Tech" theme with a rich emerald and dark green color palette.
- **🌗 Dark/Light Mode**: Fully responsive theme switching with optimized text contrast.
- **📱 Responsive Layout**:
  - **Desktop**: Collapsible Side Navigation.
  - **Mobile**: Swipeable Drawer Navigation.
- **✨ Advanced Animations**:
  - 3D Tilt Effects on Project Cards.
  - Infinite Scrolling Tech Stack Marquee.
  - Parallax Scrolling Sections.
  - Page Transition Effects.
- **🔒 Secure Interactions**:
  - **Contact Form**: Protected by Google ReCaptcha.
  - **Resume Request**: Secure request flow (Email Gate) protected by ReCaptcha.
- **⚡ Performance**: Optimized with Next.js App Router and server-side rendering.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod Validation
- **Security**: React Google ReCaptcha

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd portfolio-site
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Environment Setup:**
   Create a `.env.local` file in the root directory and add the following keys (required for ReCaptcha):
   ```bash
   NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key_here
   RECAPTCHA_SECRET_KEY=your_secret_key_here
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deployment

The project is optimized for deployment on [Vercel](https://vercel.com).

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket).
2. Import the project into Vercel.
3. Add the **Environment Variables** (`NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY`) in the Vercel dashboard.
4. Deploy!

## License

MIT License.
