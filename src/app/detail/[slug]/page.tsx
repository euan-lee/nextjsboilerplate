"use client";
import { use } from "react";
import { Comment } from "../components/comment";
import { usePostContext } from "@/_context/postContext";
import {
  TypographyH1,
  TypographyH4,
  TypographyH5,
  TypographyH2,
} from "@/components/ui/typography/typographies";

import { CommentForm } from "../components/commentform";
import { useIsMounted } from "@/_hooks/useIsMounted";
import { DeletePostButton } from "../components/deletepostbutton";
import { CommentType } from "@/_type/type";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

const BlogDetailPage = ({ params }: BlogDetailPageProps) => {
  const isMounted = useIsMounted();
  const { slug: postId } = use(params);
  const { posts } = usePostContext();

  const post = posts.find((post) => post.id === postId);

  if (!isMounted) return <TypographyH2>로딩 중...</TypographyH2>;
  if (!post) {
    return <TypographyH2>없는 페이지입니다.</TypographyH2>;
  }

  return (
    <div className="p-6 w-full">
      <TypographyH1>{post.title}</TypographyH1>
      <TypographyH4>{post.content}</TypographyH4>
      <DeletePostButton />
      <div className="mt-6">
        <TypographyH2>댓글</TypographyH2>
        {post.comments.length === 0 ? (
          <TypographyH5>댓글이 없습니다.</TypographyH5>
        ) : (
          <ul className="flex flex-col gap-3 mb-4">
            {post.comments.map((comment: CommentType) => (
              <Comment key={comment.id} comment={comment} />
            ))}
          </ul>
        )}
        <CommentForm />
      </div>
    </div>
  );
};

export default BlogDetailPage;
