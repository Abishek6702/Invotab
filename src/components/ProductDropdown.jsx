import React, { useState, useRef, useEffect } from "react";

const ProductDropdown = ({ value, onChange, options }) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef();

  const filtered = options.filter((prod) =>
    prod?.toLowerCase().includes(search.toLowerCase())
  );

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
        {value || "Select product"}
      </button>
      {open && (
        <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-60 overflow-auto shadow">
          <input
            type="text"
            placeholder="Search product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 border-b border-gray-200 text-sm outline-none"
            autoFocus
          />
          {filtered.length === 0 ? (
            <div className="px-3 py-2 text-gray-400 text-sm">
              No products found
            </div>
          ) : (
            filtered.map((prod) => (
              <div
                key={prod}
                className={`px-3 py-2 cursor-pointer hover:bg-blue-50 text-sm ${
                  prod === value ? "bg-blue-100 font-semibold" : ""
                }`}
                onClick={() => {
                  onChange(prod);
                  setOpen(false);
                  setSearch("");
                }}
              >
                {prod}
              </div>
            ))
          )}
          {value && (
            <div
              className="px-3 py-2 text-xs text-blue-600 cursor-pointer hover:underline"
              onClick={() => {
                onChange("");
                setOpen(false);
                setSearch("");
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

export default ProductDropdown;
