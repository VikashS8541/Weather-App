import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { X } from "lucide-react";

const SearchBar = ({setSearch}) => {

  // Get local search that could help for optimize the code.
  const [localSearch , setLocalSearch] = useState("");

  console.log(localSearch)

// Debouce search field and optimize the code
useEffect(() => {
  if (!localSearch.trim()) return;

  const timer = setTimeout(() => {
    setSearch(prev => {
      if (prev === localSearch) return prev;
      return localSearch;
    });
  }, 300);

  return () => clearTimeout(timer);
}, [localSearch, setSearch]);

  return (
    <div className="search-bar mt-auto">
      <div className="container">
        <div className="search-box flex items-center justify-between gap-4 w-full border border-purple-400 py-4 px-4 rounded-md">
          <Search className="text-purple-600" />
          <input
            type="text"
            value={localSearch}
            onChange={(e)=> setLocalSearch(e.target.value)}
            placeholder="Search your city..."
            className="flex-1 text-white"
          />

          {/* Agar search field may text ho tabhi close icon dikhana chaiye varna aesha nahi */}
          {localSearch && <X onClick={()=> setLocalSearch("")} className="text-purple-600" />}
        </div>
      </div>
    </div>
  );
};  

export default SearchBar;
