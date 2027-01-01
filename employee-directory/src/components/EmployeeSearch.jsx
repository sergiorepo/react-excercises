
export default function EmployeeSearch({ onSearchChange, searchTerm }) {
    return (
        <div className="flex items-center gap-3">
            <label for="search-box" className="text-sm font-medium text-gray-700" >Search:</label>
            <input id="search-box" type="search" placeholder="Search employees..." 
                value={searchTerm} onChange={(e) => onSearchChange(e.target.value)} 
                className="border border-gray-300 px-1 py1 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"/>
        </div>
    )
}