import { useState } from 'react'
import EmployeeCount from './components/EmployeeCount';
import EmployeeTable from './components/EmployeeTable';
import Heading from './components/Heading';
import { employees as employeesData } from './data/employees';
import EmployeeSearch from './components/EmployeeSearch';

export default function App() {

  const [searchTerm, setSearchTerm] = useState('');

  function handleSearchChange(value) {
    setSearchTerm(value);
  }

  const filteredEmployees = employeesData.filter((employee) => employee.firstName.concat(' ', employee.lastName).toLowerCase().includes(searchTerm.trim().toLowerCase()));

  return (
    <>
      <Heading />
      <EmployeeCount employeesTotal={employeesData.length} employeesVisible={filteredEmployees.length} />
      <EmployeeSearch onSearchChange={handleSearchChange} searchTerm={searchTerm} />
      <EmployeeTable employees={filteredEmployees} />
    </>
  );
}