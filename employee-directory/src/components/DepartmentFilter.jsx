export default function DepartmentFilter({selectedDepartment, deparments, setSelectedDepartment}){
    return (
        <select value={selectedDepartment} onChange={(e)=>setSelectedDepartment(e.target.value)}>
            {deparments.map(department => (
                <option value={department}>{department}</option>
                )
            )}
        </select>
    )

}