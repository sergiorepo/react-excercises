
export default function EmployeeSearch({ onSearchChange, searchTerm }) {
    return (
        <input type="search" placeholder="Search employees..."
            value={searchTerm} onChange={(e) => onSearchChange(e.target.value)} />
    )
}