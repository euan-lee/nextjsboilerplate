"use client";

import { useRef } from "react";
import { useParams } from "next/navigation";
import { CommentType } from "@/_type/type";
import { usePostContext } from "@/_context/postContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import dayjs from "dayjs";
import { toast } from "sonner";

/**
 * 댓글 작성 폼 컴포넌트
 *
 * @component
 * @description
 * - 사용자가 댓글을 작성하고 제출할 수 있는 폼을 제공합니다.
 * - 제출 시 비즈니스 로직 `addNewComment`를 호출하여 댓글을 추가합니다.
 * - 댓글 내용이 비어있거나 게시글 ID가 없으면 오류 메시지를 표시합니다.
 * - 댓글 등록 성공/실패 시 토스트 알림을 표시합니다.
 *
 * @example
 * <CommentForm />
 *
 * 동작:
 * - Textarea에 입력된 값을 가져와 trim 후 유효성 검사
 * - 유효하면 새로운 CommentType 객체 생성 및 context에 전달
 * - 등록 후 Textarea 초기화
 */
export const CommentForm = () => {
  const { addNewComment } = usePostContext();
  const commentRef = useRef<HTMLTextAreaElement>(null);
  const { slug: postId } = useParams();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentRef.current) return;
    if (!postId) {
      toast.error("게시글 ID가 없습니다.");
      return;
    }

    const value = commentRef.current.value.trim();
    if (!value) {
      toast.error("댓글이 비었습니다.");
      return;
    }

    const newComment: CommentType = {
      id: crypto.randomUUID(),
      comment: value,
      createdAt: dayjs().format("YYYY-MM-DD HH:mm:ss"),
    };

    try {
      addNewComment(postId as string, newComment);
      commentRef.current.value = "";
      toast.success("댓글이 등록되었습니다.");
    } catch (error) {
      toast.error("댓글 등록에 실패했습니다.");
    }
  };

  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <Textarea
        ref={commentRef}
        placeholder="댓글 작성..."
        className="flex-1 h-12"
      />
      <Button type="submit" className="h-16">
        등록
      </Button>
    </form>
  );
};
