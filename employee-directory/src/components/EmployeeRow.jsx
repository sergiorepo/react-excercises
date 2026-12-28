import StatusBadge from './StatusBadge';

export default function EmployeeRow({ id, firstName, lastName, department, position, active }) {
    return (
        <tr>
            <td className="px-6 py-4 whitespace-nowrap">{id}</td>
            <td className="px-6 py-4 whitespace-nowrap">{firstName}</td>
            <td className="px-6 py-4 whitespace-nowrap">{id}</td>
            <td className="px-6 py-4 whitespace-nowrap">{lastName}</td>
            <td className="px-6 py-4 whitespace-nowrap">{department}</td>
            <td className="px-6 py-4 whitespace-nowrap">{position}</td>
            <td className="px-6 py-4 whitespace-nowrap"><StatusBadge active={active} /></td>
        </tr>
    )
}

