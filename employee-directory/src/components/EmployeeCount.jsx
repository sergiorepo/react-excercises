export default function EmployeeCount({employeesVisible, employeesTotal}){
    return (
        <h2 className="text-lg m-5">Viewing {employeesVisible} of {employeesTotal} Employees.</h2>
    )
}