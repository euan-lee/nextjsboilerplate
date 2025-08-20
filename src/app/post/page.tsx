"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import { PostType } from "@/_type/type";
import { usePostContext } from "@/_context/postContext";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { TypographyH2 } from "@/components/ui/typography/typographies";

/**
 * 게시글 작성 페이지 컴포넌트
 *
 * @component
 * @description
 * - 사용자가 새 게시글을 작성할 수 있는 폼을 제공합니다.
 * - 제목과 내용을 입력 후 제출하면 context의 `addNewPost`를 호출하여 게시글을 추가합니다.
 * - 작성 성공 시 입력 필드를 초기화하고, 메인 페이지(`/main`)로 이동합니다.
 * - 작성 실패 시 토스트 메시지를 통해 오류를 표시합니다.
 *
 * @example
 * <Post />
 *
 * 동작:
 * - Input과 Textarea에서 제목과 내용을 가져와 유효성 검사
 * - 새로운 PostType 객체 생성 및 context에 전달
 * - 등록 후 입력 필드 초기화 및 페이지 이동
 */
const Post = () => {
  const { addNewPost } = usePostContext();
  const titleRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const title = titleRef.current?.value;
    const content = contentRef.current?.value;

    if (!title || !content) {
      toast.error("제목과 내용을 모두 입력해주세요!");
      return;
    }

    const newPost: PostType = {
      id: uuidv4(),
      title,
      content,
      comments: [],
      createdAt: Date.now(),
    };
    try {
      addNewPost(newPost);

      if (titleRef.current) titleRef.current.value = "";
      if (contentRef.current) contentRef.current.value = "";

      toast.success("게시글이 작성되었습니다!");
      router.push("/main");
    } catch (error) {
      toast.error("게시글 작성에 실패했습니다. 다시 시도해주세요.");
    }
  };

  return (
    <div className="w-full p-6">
      <TypographyH2>게시글 작성</TypographyH2>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col justify-center gap-4 h-[400px]">
        <Input ref={titleRef} placeholder="제목" />
        <Textarea ref={contentRef} placeholder="내용" className="flex-1" />
        <Button type="submit">작성</Button>
      </form>
    </div>
  );
};

export default Post;
