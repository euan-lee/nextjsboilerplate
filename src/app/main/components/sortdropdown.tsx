"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@radix-ui/react-dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { usePostContext } from "@/_context/postContext";
import { useSearchParams } from "next/navigation";

/**
 * 게시글 정렬 드롭다운 컴포넌트
 *
 * @component
 * @example
 * <SortDropdown />
 *
 * 사용 가능한 정렬 옵션:
 * - 최신: "latest"
 * - 역최신: "oldest"
 * - 댓글 많은순: "comment"
 * - 댓글 적은순: "commentDesc"
 *
 * 선택된 정렬 옵션은 URL의 쿼리 파라미터 `sort`에 반영되며,
 * PostContext의 정렬 함수가 호출됩니다.
 */
const SortDropdown = () => {
  const searchParams = useSearchParams();
  const sortParam = searchParams.get("sort") || "latest";
  const { sortByDate, sortByComments } = usePostContext();

  const SORT_FUNCTIONS: Record<string, () => void> = {
    latest: () => sortByDate(true),
    oldest: () => sortByDate(false),
    comment: () => sortByComments(true),
    commentDesc: () => sortByComments(false),
  };

  const handleSort = (sortOrder: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", sortOrder);
    window.history.pushState(null, "", `?${params.toString()}`);
    SORT_FUNCTIONS[sortOrder]?.();
  };

  const currentLabel =
    sortParam === "latest"
      ? "최신"
      : sortParam === "oldest"
      ? "역최신"
      : sortParam === "comment"
      ? "댓글 많은순"
      : sortParam === "commentDesc"
      ? "댓글 적은순"
      : "정렬 필터";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center gap-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-colors">
          {currentLabel}
          <ChevronDown className="h-4 w-4 text-gray-500" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="z-[99] w-40 bg-white rounded-md shadow-lg p-2 border border-gray-200">
        <DropdownMenuItem
          onClick={() => handleSort("comment")}
          className="p-2 rounded-md hover:bg-blue-100 cursor-pointer">
          댓글 많은순
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleSort("commentDesc")}
          className="p-2 rounded-md hover:bg-blue-100 cursor-pointer">
          댓글 적은순
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleSort("latest")}
          className="p-2 rounded-md hover:bg-blue-100 cursor-pointer">
          최신
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleSort("oldest")}
          className="p-2 rounded-md hover:bg-blue-100 cursor-pointer">
          역최신
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SortDropdown;
