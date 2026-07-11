import type React from "react";

type PaginationProps = {
  offset: number;
  pageSize: number;
  hasNext: boolean;
  onOffsetChange: (offset: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  offset,
  pageSize,
  hasNext,
  onOffsetChange,
}) => {
  const handlePrevious = () => onOffsetChange(offset - pageSize);
  const handleNext = () => onOffsetChange(offset + pageSize);

  return (
    <div className="pagination">
      <button onClick={handlePrevious} disabled={offset <= 0}>
        Previous
      </button>
      <button onClick={handleNext} disabled={!hasNext}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
