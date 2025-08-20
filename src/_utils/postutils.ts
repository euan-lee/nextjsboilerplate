import { PostType, CommentType } from "@/_type/type";

/**
 * 게시글 목록에 새 게시글을 추가합니다.
 * @param posts 기존 게시글 배열
 * @param newPost 추가할 게시글
 * @returns 새 게시글이 포함된 배열
 */
export const addPost = (posts: PostType[], newPost: PostType): PostType[] => {
  return [...posts, newPost];
};

/**
 * 특정 게시글을 삭제합니다.
 * @param posts 기존 게시글 배열
 * @param postId 삭제할 게시글 ID
 * @returns 지정한 게시글이 제거된 배열
 */
export const deletePost = (posts: PostType[], postId: string): PostType[] => {
  return posts.filter((post) => post.id !== postId);
};

/**
 * 특정 게시글을 조회합니다.
 * @param posts 게시글 배열
 * @param postId 조회할 게시글 ID
 * @returns 찾은 게시글 또는 undefined
 */
export const findPost = (
  posts: PostType[],
  postId: string
): PostType | undefined => {
  return posts.find((post) => post.id === postId);
};

/**
 * 특정 게시글에 새 댓글을 추가합니다.
 * @param posts 게시글 배열
 * @param postId 댓글을 추가할 게시글 ID
 * @param newComment 추가할 댓글
 * @returns 댓글이 추가된 게시글 배열
 */
export const addComment = (
  posts: PostType[],
  postId: string,
  newComment: CommentType
): PostType[] => {
  return posts.map((post) =>
    post.id === postId
      ? { ...post, comments: [...post.comments, newComment] }
      : post
  );
};

/**
 * 댓글 수 기준으로 게시글을 정렬합니다.
 * @param posts 게시글 배열
 * @param desc 내림차순 여부 (기본값: true)
 * @returns 댓글 수 기준으로 정렬된 게시글 배열
 */
export const sortPostsByCommentCount = (
  posts: PostType[],
  desc: boolean = true
): PostType[] => {
  return [...posts].sort((a, b) =>
    desc
      ? b.comments.length - a.comments.length
      : a.comments.length - b.comments.length
  );
};

/**
 * 작성일 기준으로 게시글을 정렬합니다.
 * @param posts 게시글 배열
 * @param newestFirst 최신순 여부 (기본값: true)
 * @returns 작성일 기준으로 정렬된 게시글 배열
 */
export const sortPostsByDate = (
  posts: PostType[],
  newestFirst: boolean = true
): PostType[] => {
  return [...posts].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return newestFirst ? dateB - dateA : dateA - dateB;
  });
};
