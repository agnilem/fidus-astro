import '@/styles/site.css';
import Scripts from './Scripts';

/**
 * Document shell only. Head tags and page chrome come from src/layouts/Base.tsx,
 * which every page renders, the way every Astro page renders Base.astro.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
