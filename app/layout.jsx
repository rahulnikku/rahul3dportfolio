import "./globals.css";

export const metadata = {
  title: "Rahul Sharma — 3D Artist",
  description: "Portfolio of Rahul Sharma, 3D Artist & Visualizer. Product visualization, hard-surface modeling, materials and cinematic rendering."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}