"use client";

import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import Link from "next/link";
import { usePostContext } from "@/_context/postContext";
import { useIsMounted } from "@/_hooks/useIsMounted";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { SkeletonRow } from "./components/skeleton";

const TABLE_HEIGHT = 500;
const ROW_HEIGHT = 70;

/**
 * 가상화 테이블 컴포넌트
 *
 * 게시글 목록을 가상 스크롤을 이용해 렌더링
 * 로딩 중에는 스켈레톤 행을 보여주며,
 * 게시글이 없으면 안내 메시지를 표시
 *
 * @returns VirtualizedTable JSX
 */
const VirtualizedTable = () => {
  const parentRef = useRef<HTMLDivElement>(null); // 테이블 스크롤 컨테이너 참조
  const { posts } = usePostContext(); // 게시글 상태 가져오기
  const mounted = useIsMounted(); // 클라이언트 렌더링 여부 확인

  const rowVirtualizer = useVirtualizer({
    count: posts.length, // 총 행 개수
    getScrollElement: () => parentRef.current, // 스크롤 컨테이너
    estimateSize: () => ROW_HEIGHT, // 각 행 높이
    overscan: 5, // 미리 렌더링할 행 개수
  });

  return (
    <>
      {/* 테이블 헤더 */}
      <Table className="w-full">
        <TableHeader>
          <TableRow>
            <TableHead className="flex items-center justify-center w-full ">
              제목
            </TableHead>
          </TableRow>
        </TableHeader>
      </Table>

      {/* 스크롤 영역 */}
      <div
        ref={parentRef}
        className="overflow-auto w-full "
        style={{ position: "relative", height: TABLE_HEIGHT }}>
        <Table className="w-full ">
          <TableBody
            className="relative"
            style={{
              height: mounted
                ? `${rowVirtualizer.getTotalSize()}px`
                : `${TABLE_HEIGHT}px`,
            }}>
            {mounted ? (
              posts.length > 0 ? (
                // 가상화된 게시글 행 렌더링
                rowVirtualizer.getVirtualItems().map((virtualRow) => {
                  const post = posts[virtualRow.index];
                  return (
                    <TableRow
                      key={post.id}
                      className="absolute left-0 w-full border-b "
                      style={{
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${virtualRow.start}px)`,
                      }}>
                      <TableCell className="h-full w-full flex justify-center items-center p-4 ">
                        <Link href={`/detail/${post.id}`}>{post.title}</Link>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                // 게시물이 없는 경우 안내 메시지
                <TableRow className="absolute left-0 w-full">
                  <TableCell
                    className="flex justify-center items-center text-gray-500 bg-gray-50"
                    style={{ height: TABLE_HEIGHT }}>
                    <div className="text-center">
                      <div className="text-6xl mb-4 opacity-20">📝</div>
                      <div className="text-lg font-medium mb-2">
                        게시물이 없습니다
                      </div>
                      <div className="text-sm text-gray-400">
                        첫 번째 게시물을 작성해보세요
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              )
            ) : (
              // 로딩 중에는 스켈레톤 표시
              Array.from({ length: 20 }).map((_, index) => (
                <SkeletonRow
                  key={`skeleton-${index}`}
                  style={{
                    height: `${ROW_HEIGHT}px`,
                    transform: `translateY(${index * ROW_HEIGHT}px)`,
                  }}
                />
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default VirtualizedTable;
