type PaginationProps = {
  offset: number;
  pageSize: number;
  hasNext: boolean;
  onOffsetChange: (offset: number) => void;
};

export default function Pagination({
  offset,
  pageSize,
  hasNext,
  onOffsetChange,
}: PaginationProps) {
  return (
    <div className="pagination">
      <button
        onClick={() => onOffsetChange(offset - pageSize)}
        disabled={offset <= 0}
      >
        Previous
      </button>
      <button
        onClick={() => onOffsetChange(offset + pageSize)}
        disabled={!hasNext}
      >
        Next
      </button>
    </div>
  );
}
