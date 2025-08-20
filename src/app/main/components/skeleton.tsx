import { TableRow, TableCell } from "@/components/ui/table";

/**
 * 테이블 로딩 스켈레톤 행 컴포넌트
 *
 * 데이터 로딩 중에 테이블의 행 자리를 표시하기 위한 UI
 *
 * @param style - 테이블 행에 적용할 CSS 스타일
 * @returns 로딩 스켈레톤 테이블 행 JSX
 */
export const SkeletonRow = ({ style }: { style: React.CSSProperties }) => (
  <TableRow
    className="absolute left-0 w-full border-b border-gray-100"
    style={style}>
    <TableCell className="h-full w-full flex justify-center items-center p-4 bg-white">
      <div className="flex items-center justify-center w-full space-x-4">
        <div className="flex flex-col space-y-2 w-3/4">
          <div className="h-4 bg-gray-200 rounded-md animate-pulse" />
          <div className="h-3 bg-gray-200 rounded-md animate-pulse w-2/3" />
        </div>

        <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
      </div>
    </TableCell>
  </TableRow>
);
