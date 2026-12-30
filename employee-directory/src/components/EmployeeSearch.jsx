
export default function EmployeeSearch(){
    return (
        <input type="search" onChange={(e) => fiterEmployees(e.target.value)} placeholder="Search employees..."/>
    )
}