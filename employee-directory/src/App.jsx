import EmployeesCount from './components/EmployeeCount';
import EmployeeTable from './components/EmployeeTable';
import Heading from './components/Heading'; 
import { employees as employeesData } from  './data/employees'


export default function App() {
  return (
    <>
    <Heading/>
    <EmployeesCount employees={employeesData} />
    <EmployeeTable employees={employeesData} />
    </>
  );
}