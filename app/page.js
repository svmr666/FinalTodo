"use client";
import { useState } from "react";
import { List } from "./_components/list";
import { Alert } from "./_components/alert";

export default function Home() {
  const [style, setStyle] = useState("All");
  const [inputvalue, setinputvalue] = useState("");
  const [savedInput, setsavedInput] = useState([]);
  const [showAlert, setShowAlert] = useState(false);

  const inputAdd = () => {
    if (inputvalue.trim() === "") {
      setShowAlert(true);
      return;
    }
    setsavedInput([
      ...savedInput,
      {
        id: Date.now(),
        text: inputvalue,
        check: false,
      },
    ]);
    setinputvalue("");
    setShowAlert(false);
  };

  const toggleCheck = (id) => {
    setsavedInput(
      savedInput.map((item) =>
        item.id === id ? { ...item, check: !item.check } : item,
      ),
    );
  };

  const deleteItem = (id) => {
    setsavedInput(savedInput.filter((item) => item.id !== id));
  };

  const clearCompleted = () => {
    setsavedInput(savedInput.filter((item) => !item.check));
  };

  const filteredInput = savedInput.filter((item) => {
    if (style === "Active") return !item.check;
    if (style === "Completed") return item.check;
    return true;
  });

  const completedCount = savedInput.filter((item) => item.check).length;

  return (
    <div className="bg-blue-200 w-screen h-screen flex justify-center items-center font-sans">
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-center text-black">
          To-Do list
        </h1>

        {showAlert && (
          <div className="bg-red-100 text-red-600 text-sm px-4 py-2 rounded-lg">
            Task нэмнэ үү!
          </div>
        )}

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Add a new task..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-base outline-none focus:border-blue-500 placeholder-gray-400 text-black"
            value={inputvalue}
            onChange={(e) => {
              setinputvalue(e.target.value);
              if (showAlert) setShowAlert(false);
            }}
            onKeyDown={(e) => e.key === "Enter" && inputAdd()}
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
            onClick={inputAdd}
          >
            Add
          </button>
        </div>

        <div className="flex gap-2">
          {["All", "Active", "Completed"].map((tab) => (
            <button
              key={tab}
              onClick={() => setStyle(tab)}
              className={`font-medium px-4 py-2 rounded-lg text-sm transition-colors ${
                style === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-col-reverse gap-2">
          {filteredInput.map((item) => (
            <List
              key={item.id}
              dolist={item.text}
              checked={item.check}
              onToggle={() => toggleCheck(item.id)}
              onDelete={() => deleteItem(item.id)}
            />
          ))}
        </div>

        {savedInput.length > 0 && (
          <Alert
            completedCount={completedCount}
            totalCount={savedInput.length}
            onClearCompleted={clearCompleted}
          />
        )}

        {savedInput.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-lg">
            No tasks yet. Add one above!
          </div>
        )}

        <div className="text-center text-sm text-gray-500 mt-2 flex justify-center gap-1">
          Powered by{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Pinecone academy
          </a>
        </div>
      </div>
    </div>
  );
}
