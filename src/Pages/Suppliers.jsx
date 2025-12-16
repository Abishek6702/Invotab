import React, { useState, useMemo, useRef, useEffect } from "react";
import { Plus, ArrowDownToLine, X } from "lucide-react";
import AddSupplierModal from "../components/AddSupplierModal";
import SupplierTable from "../components/SupplierTable";

const ProductDropdown = ({ value, onChange, options }) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef();

  const filtered = options.filter((prod) =>
    prod.toLowerCase().includes(search.toLowerCase())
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

const Suppliers = () => {
  const [showAddSupplierModal, setShowAddSupplierModal] = useState(false);

  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchName, setSearchName] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterProduct, setFilterProduct] = useState("");

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token"); // adjust if stored differently
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URI}/api/suppliers`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch suppliers");
        const data = await res.json();
        setSuppliers(data);
      } catch (err) {
        console.error(err);
        setError(err.message || "Error fetching suppliers");
      } finally {
        setLoading(false);
      }
    };
    fetchSuppliers();
  }, []);

  const allProducts = useMemo(() => {
    return Array.from(new Set(suppliers.map((s) => s.product)));
  }, [suppliers]);

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((s) => {
      const matchesName = s.name?.toLowerCase().includes(searchName.toLowerCase());
      const matchesType = filterType ? s.type === filterType : true;
      const matchesProduct = filterProduct ? s.product === filterProduct : true;
      return matchesName && matchesType && matchesProduct;
    });
  }, [suppliers, searchName, filterType, filterProduct]);

  const handleClearFilters = () => {
    setSearchName("");
    setFilterType("");
    setFilterProduct("");
  };

  return (
    <div className="bg-white rounded-xl min-h-[85vh] p-4 relative">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold text-gray-600">Suppliers</h2>
          <div className="flex flex-col md:flex-row md:items-center gap-2 w-fit">
            <input
              type="text"
              placeholder="Search by Name"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full md:w-40 outline-none"
            />

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full md:w-40 outline-none"
            >
              <option value="">All Types</option>
              <option value="taking return">Taking Return</option>
              <option value="Not Taking Return">Not Taking Return</option>
            </select>

            <ProductDropdown
              value={filterProduct}
              onChange={setFilterProduct}
              options={allProducts}
            />
            <div className="hidden lg:flex">
              <button
                onClick={handleClearFilters}
                className="flex items-center gap-1 bg-gray-100 border border-gray-300 text-gray-600 rounded-md px-3 py-2 text-sm cursor-pointer"
              >
                <X className="w-4 h-4" /> Clear
              </button>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddSupplierModal(true)}
            className="bg-[#009ED8] text-white rounded-md px-4 py-2 text-sm flex items-center gap-1"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden md:block">Add Supplier</span>
          </button>
          <button className="bg-[#0ACF83] text-white border border-gray-300 rounded-md px-4 py-2 text-sm flex items-center gap-1">
            <ArrowDownToLine className="w-5 h-5" />
            <span className="hidden md:block">Download</span>
          </button>
        </div>
      </div>

      <AddSupplierModal
        isOpen={showAddSupplierModal}
        onClose={() => setShowAddSupplierModal(false)}
      />

      {loading && <div className="text-center text-gray-500">Loading suppliers...</div>}
      {error && <div className="text-center text-red-500">{error}</div>}

      <div className="h-[calc(100%-10px)] overflow-auto">
        <SupplierTable suppliers={filteredSuppliers} />
      </div>
    </div>
  );
};

export default Suppliers;
