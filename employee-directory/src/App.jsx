import EmployeeDirectory from './components/EmployeeDirectory';
import Heading from './components/Heading';

export default function App() {
  return (
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <Heading />
      <main>
        <EmployeeDirectory />
      </main>
    </div>
  );
}