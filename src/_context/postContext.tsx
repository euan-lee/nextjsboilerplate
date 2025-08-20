"use client";

import { createContext, useContext, ReactNode } from "react";
import { PostType, CommentType } from "@/_type/type";
import {
  addPost,
  deletePost,
  addComment,
  sortPostsByCommentCount,
  sortPostsByDate,
} from "@/_utils/postutils";
import { useLocalStorage } from "@/_hooks/useLocalStorage";

/**
 * 포스트 관련 상태와 메서드를 제공하는 컨텍스트 타입
 */
interface PostContextType {
  /** 현재 저장된 게시글 목록 */
  posts: PostType[];

  /** 새로운 게시글을 추가 */
  addNewPost: (newPost: PostType) => void;

  /** 특정 게시글을 삭제 */
  removePost: (postId: string) => void;

  /** 특정 게시글에 새로운 댓글을 추가 */
  addNewComment: (postId: string, newComment: CommentType) => void;

  /** 댓글 수 기준으로 게시글 정렬 */
  sortByComments: (asc: boolean) => void;

  /** 작성일 기준으로 게시글 정렬 */
  sortByDate: (newestFirst: boolean) => void;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

/**
 * PostContext.Provider를 감싸는 컴포넌트
 *
 * @param {ReactNode} children - 하위 컴포넌트
 *
 * @example
 * <PostProvider>
 *   <App />
 * </PostProvider>
 */
export const PostProvider = ({ children }: { children: ReactNode }) => {
  const [posts, setPosts] = useLocalStorage<PostType[]>("posts", []);

  const addNewPost = (newPost: PostType) =>
    setPosts((prev) => addPost(prev, newPost));
  const removePost = (postId: string) =>
    setPosts((prev) => deletePost(prev, postId));
  const addNewComment = (postId: string, newComment: CommentType) =>
    setPosts((prev) => addComment(prev, postId, newComment));

  const sortByComments = (asc: boolean) =>
    setPosts((prev) => sortPostsByCommentCount(prev, asc));
  const sortByDate = (newestFirst: boolean) =>
    setPosts((prev) => sortPostsByDate(prev, newestFirst));

  return (
    <PostContext.Provider
      value={{
        posts,
        addNewPost,
        removePost,
        addNewComment,
        sortByComments,
        sortByDate,
      }}>
      {children}
    </PostContext.Provider>
  );
};

/**
 * PostContext를 사용하기 위한 커스텀 훅
 *
 * @returns {PostContextType} PostContext 값
 * @throws PostProvider 안에서 사용되지 않으면 에러 발생
 *
 * @example
 * const { posts, addNewPost } = usePostContext();
 */
export const usePostContext = () => {
  const context = useContext(PostContext);
  if (!context)
    throw new Error("usePostContext는 PostProvider 안에서만 사용 가능합니다.");
  return context;
};
