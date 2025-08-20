import { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import SortDropdown from "./components/sortdropdown";
import { TypographyH2 } from "@/components/ui/typography/typographies";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="w-full p-6 ">
      <TypographyH2>게시글 목록</TypographyH2>

      <div className="flex justify-end mb-4 gap-2">
        <SortDropdown />
        <Button asChild>
          <Link href="/post">글쓰기</Link>
        </Button>
      </div>

      <div className="flex flex-col gap-2 w-full">
        <div>{children}</div>
      </div>
    </div>
  );
}
