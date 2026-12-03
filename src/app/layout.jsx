import './globals.css';

export const metadata = {
  title: 'MVP Builders | Roofing, Electrical & Design-Build Remodeling — Woodland Hills, CA',
  description:
    'Licensed California design-build contractor (CSLB #1009142) with 18+ years of experience and 3,000+ completed projects. Focused on residential roofing, electrical work, remodeling, ADUs, and additions.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAFAF7] text-[#202923] antialiased selection:bg-[#07583F] selection:text-[#FAFAF7]">
        {children}
      </body>
    </html>
  );
}
