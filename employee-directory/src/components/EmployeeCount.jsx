export default function EmployeeCount({ employeesVisible, employeesTotal }) {
    return (
        <div className="text-right">
            <h2 className="text-sm font-medium text-gray-700">Viewing {employeesVisible} of {employeesTotal} Employees.</h2>
        </div>
    )
}