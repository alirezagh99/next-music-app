import "@/app/globals.css";
import { PlayerLayout } from "@/components/PlayerLayout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <PlayerLayout>{children}</PlayerLayout>;
}
