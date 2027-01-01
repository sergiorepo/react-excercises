import { useState } from 'react'
import EmployeeCount from './EmployeeCount';
import EmployeeTable from './EmployeeTable';
import { employees as employeesData } from '../data/employees';
import EmployeeSearch from './EmployeeSearch';

export default function EmployeeDirectory(){
    const [searchTerm, setSearchTerm] = useState('');

    function handleSearchChange(value) {
        setSearchTerm(value);
    }

    const filteredEmployees = employeesData.filter((employee) => employee.firstName.concat(' ', employee.lastName).toLowerCase().includes(searchTerm.trim().toLowerCase()));
    return (
        <>
            <div className='columns-2 py-3'>
                <EmployeeSearch onSearchChange={handleSearchChange} searchTerm={searchTerm} />
                <EmployeeCount employeesVisible={filteredEmployees.length} employeesTotal={employeesData.length} />
            </div>
            <EmployeeTable employees={filteredEmployees} />
        </>
    )
}