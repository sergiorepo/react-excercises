import StatusBadge from './StatusBadge';

export default function EmployeeRow({ employee }) {
    return (
        <tr>
            <td className="px-6 py-4 whitespace-nowrap">{employee.id}</td>
            <td className="px-6 py-4 whitespace-nowrap">{employee.firstName}</td>
            <td className="px-6 py-4 whitespace-nowrap">{employee.lastName}</td>
            <td className="px-6 py-4 whitespace-nowrap">{employee.department}</td>
            <td className="px-6 py-4 whitespace-nowrap">{employee.position}</td>
            <td className="px-6 py-4 whitespace-nowrap"><StatusBadge active={employee.active} /></td>
        </tr>
    )
}

