import React, { useState, useRef, useEffect } from "react";

const StatusDropdown = ({ value, onChange, options }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative w-full md:w-40" ref={ref}>
      <button
        type="button"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-left text-sm bg-white"
        onClick={() => setOpen((o) => !o)}
      >
        {value || "Select status"}
      </button>
      {open && (
        <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-60 overflow-auto shadow">
          {options.length === 0 ? (
            <div className="px-3 py-2 text-gray-400 text-sm">
              No statuses found
            </div>
          ) : (
            options.map((status) => (
              <div
                key={status}
                className={`px-3 py-2 cursor-pointer hover:bg-blue-50 text-sm ${
                  status === value ? "bg-blue-100 font-semibold" : ""
                }`}
                onClick={() => {
                  onChange(status);
                  setOpen(false);
                }}
              >
                {status}
              </div>
            ))
          )}
          {value && (
            <div
              className="px-3 py-2 text-xs text-blue-600 cursor-pointer hover:underline"
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
            >
              Clear selection
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StatusDropdown;
