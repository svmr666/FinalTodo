export const List = ({ dolist, checked, onToggle, onDelete }) => {
  return (
    <div className="bg-[#F3F4F6] w-full flex justify-between rounded-lg h-15 items-center">
      <div className="flex gap-2.5 justify-center items-center">
        <input
          className="w-5 h-5 ml-4"
          type="checkbox"
          checked={checked}
          onChange={onToggle}
        />
        <p className={checked ? "line-through text-gray-400" : "text-black"}>
          {dolist}
        </p>
      </div>
      <button
        className="bg-[#FEF2F2] text-red-600 rounded-lg mr-4 w-16 h-7"
        onClick={onDelete}
      >
        Delete
      </button>
    </div>
  );
};
