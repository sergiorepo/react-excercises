import EmployeeCount from './components/EmployeeCount';
import EmployeeTable from './components/EmployeeTable';
import Heading from './components/Heading'; 
import { employees as employeesData } from  './data/employees'


export default function App() {
  return (
    <>
    <Heading/>
    <EmployeeCount employees={employeesData.lenght} />
    <EmployeeTable employees={employeesData} />
    </>
  );
}