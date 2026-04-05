import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Access Control & Time Attendance Dashboard",
  description: "Modern access control and time attendance management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
