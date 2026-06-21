export const Alert = ({ completedCount, totalCount, onClearCompleted }) => {
  return (
    <div>
      <hr />
      <div className="flex justify-between p-4">
        <p className="text-[#6B7280]">
          {completedCount} of {totalCount} task completed
        </p>
        <button className="text-red-500" onClick={onClearCompleted}>
          Clear Completed
        </button>
      </div>
    </div>
  );
};
