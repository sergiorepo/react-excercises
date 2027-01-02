import { useState } from 'react'
import EmployeeCount from './EmployeeCount';
import EmployeeTable from './EmployeeTable';
import { employees as employeesData } from '../data/employees';
import EmployeeSearch from './EmployeeSearch';
import DepartmentFilter from './DepartmentFilter';

export default function EmployeeDirectory(){
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('');

    // CAn i Muttate the Object here???
    const departments = [...new Set(employeesData.map((employee) => employee.department))];
    departments.push("All departments")
    departments.sort();
    // This not Working, bad implementatin of the map for filtered departments
    const filteredEmployees = employeesData.filter((employee) => employee.firstName.concat(' ', employee.lastName).toLowerCase().includes(searchTerm.trim().toLowerCase()));
    const final = filteredEmployees.filter((employee) => true ? selectedDepartment === "All departments": employee.department === selectedDepartment);
   
    return (
        <>
            <div className='columns-3 py-3'>
                <EmployeeSearch onSearchChange={setSearchTerm} searchTerm={searchTerm} />
                <DepartmentFilter selectedDepartment={selectedDepartment} deparments={departments} setSelectedDepartment={setSelectedDepartment} />
                <EmployeeCount employeesVisible={final.length} employeesTotal={final.length} />
            </div>
            <EmployeeTable employees={final} />
        </>
    )
}