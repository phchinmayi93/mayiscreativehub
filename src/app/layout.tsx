import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Chinmayi P H | 3D Creative Portfolio", description: "Portfolio of Chinmayi P H — Team Leader, Full Stack Web Developer and Digital Marketing Professional.", openGraph: { title: "Chinmayi P H | 3D Creative Portfolio", description: "Technology, creativity and leadership." } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
