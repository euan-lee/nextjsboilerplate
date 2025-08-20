"use client";

import { useParams, useRouter } from "next/navigation";
import { usePostContext } from "@/_context/postContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

/**
 * 게시글 삭제 버튼 컴포넌트
 *
 * @component
 * @example
 * <DeletePostButton />
 *
 * 동작:
 * - 현재 URL의 `slug`를 통해 게시글 ID를 가져옴
 * - PostContext의 `removePost` 호출하여 게시글 삭제
 * - 성공 시 성공 토스트 메시지와 함께 `/main` 페이지로 이동
 * - 실패 시 오류 토스트 메시지 표시
 */
export const DeletePostButton = () => {
  const { removePost } = usePostContext();
  const { slug: postId } = useParams();
  const router = useRouter();

  const handleDelete = () => {
    try {
      removePost(postId as string);
      toast.success("게시글이 삭제되었습니다.");
      router.push("/main");
    } catch (e) {
      toast.error("게시글 삭제에 실패했습니다.");
    }
  };

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      className="flex items-center gap-2">
      <Trash2 size={16} />
      삭제
    </Button>
  );
};
