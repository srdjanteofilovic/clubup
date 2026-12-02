type TableHeaderRow = {
  style: string;
  children: React.ReactNode;
};

function TableHeadRow({ children, style }: TableHeaderRow) {
  return (
    <thead className="text-left">
      <tr className={style}>{children}</tr>
    </thead>
  );
}

export default TableHeadRow;
