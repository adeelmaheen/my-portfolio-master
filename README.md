# Fully Responsive Portfolio

A modern, fully responsive portfolio website built with Next.js, Tailwind CSS, and Framer Motion. It showcases projects, skills, and experience with a clean and animated interface, including a 3D model viewer.

## Live Demo

[Link to your live portfolio website]

## Features

-   **Fully Responsive:** Adapts seamlessly to all screen sizes, from mobile to desktop.
-   **Dark/Light Mode:** Easy-to-use theme toggle for user preference.
-   **3D Model Integration:** Interactive 3D model display using React Three Fiber.
-   **Smooth Animations:** Engaging user experience with animations from Framer Motion.
-   **Component-Based Architecture:** Built with reusable components for easy maintenance.
-   **Server Actions:** Contact form functionality handled by Next.js Server Actions.

## Tech Stack

-   **Framework:** [Next.js](https://nextjs.org/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Animation:** [Framer Motion](https://www.framer.com/motion/)
-   **3D:** [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction), [Drei](https://github.com/pmndrs/drei)
-   **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
-   **Icons:** [Lucide React](https://lucide.dev/)
-   **Form Management:** [React Hook Form](https://react-hook-form.com/)
-   **Schema Validation:** [Zod](https://zod.dev/)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Linting:** [ESLint](https://eslint.org/)
-   **Formatting:** [Prettier](https://prettier.io/)

## Getting Started

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server, run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
.
├── actions/                  # Next.js Server Actions (e.g., contact form)
├── app/                      # Next.js App Router pages and layout
├── components/
│   ├── sections/             # Different sections of the portfolio page
│   ├── three-models/         # React Three Fiber 3D models
│   └── ui/                   # Reusable UI components (from shadcn/ui)
├── lib/                      # Utility functions
├── public/                   # Static assets (images, 3D models)
├── .eslintrc.json
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Customization

-   **Content:** Modify the content in the files inside `components/sections/`.
-   **Projects:** Add your projects in `components/sections/projects-section.tsx`.
-   **Contact Form:** Update the server action in `actions/contact-form-action.ts` to integrate with your email service or database.
-   **3D Model:** Replace the `duck.glb` file in `public/assets/3d/` and update the component in `components/three-models/duck-model.tsx`.
-   **Theme:** Adjust colors and styles in `app/globals.css` and `tailwind.config.ts`.

## Deployment

This app is optimized for deployment on [Vercel](https://vercel.com/), the creators of Next.js.

1.  Push your code to a Git repository.
2.  Import the project on Vercel.
3.  Vercel will automatically detect the Next.js framework and configure the build settings.
4.  Deploy!

Alternatively, you can use the Vercel CLI:
```bash
npm i -g vercel
vercel
```

## License

This project is licensed under the MIT License.
