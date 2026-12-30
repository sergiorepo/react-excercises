import {useState}  from 'react'
import EmployeeCount from './components/EmployeeCount';
import EmployeeTable from './components/EmployeeTable';
import Heading from './components/Heading'; 


export default function App() {

const [employees, setEmployees] = useState('employees')
const fiterEmployees = (keyword) => {
    employees.filter((employee => employee.firstName.toLowerCase().includes(keyword.toLowerCase()) 
                                  || employee.lastName.toLowerCase().includes(keyword.toLowerCase())))
    setEmployees(employees);
}

  return (
    <>
    <Heading/>
    <EmployeeCount employees={employeesData.lenght} />
    <EmployeeTable employees={employeesData} />
    </>
  );
}