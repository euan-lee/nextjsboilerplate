import { CommentType } from "@/_type/type";

interface CommentProps {
  /** 렌더링할 댓글 객체 */
  comment: CommentType;
}

/**
 * 댓글을 렌더링하는 컴포넌트
 *
 * @component
 * @param {CommentProps} props - 댓글 정보를 포함하는 props
 * @example
 * <Comment comment={{ comment: "좋아요!", createdAt: "2025-08-20" }} />
 *
 * 동작:
 * - 댓글 내용과 작성일자를 표시
 * - 마우스 오버 시 그림자 효과로 강조
 */
export const Comment = ({ comment }: CommentProps) => {
  return (
    <li className="shadow-sm rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <p className="text-gray-800">{comment.comment}</p>
      <span className="text-gray-400 text-sm mt-2 block">
        {comment.createdAt}
      </span>
    </li>
  );
};
