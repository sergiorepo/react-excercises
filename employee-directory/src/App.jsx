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
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <Heading />
      <main>
        <div className='columns-2 py-3'>
          <EmployeeSearch onSearchChange={handleSearchChange} searchTerm={searchTerm} />
          <EmployeeCount employeesVisible={filteredEmployees.length} employeesTotal={employeesData.length} />
        </div>
        <EmployeeTable employees={filteredEmployees} />
      </main>
    </div>
  );
}