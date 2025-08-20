import { ReactNode } from "react";
import { PostProvider } from "@/_context/postContext";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "게시판",
  description: "게시판입니다",
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="ko">
    <body className="w-full  min-h-screen bg-gray-50 flex items-center justify-center">
      <PostProvider>{children}</PostProvider>
      <Toaster />
    </body>
  </html>
);

export default RootLayout;
