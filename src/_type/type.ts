/**
 * 댓글 정보를 나타내는 타입
 */
export interface CommentType {
  /** 댓글 고유 ID */
  id: string;

  /** 댓글 내용 */
  comment: string;

  /** 댓글 작성 일시 (YYYY-MM-DD HH:mm:ss 형태 문자열) */
  createdAt: string;
}

/**
 * 게시글 정보를 나타내는 타입
 */
export interface PostType {
  /** 게시글 고유 ID */
  id: string;

  /** 게시글 제목 */
  title: string;

  /** 게시글 내용 */
  content: string;

  /** 게시글 작성 일시 (밀리초 단위 타임스탬프) */
  createdAt: number;

  /** 게시글에 달린 댓글 목록 */
  comments: CommentType[];
}
