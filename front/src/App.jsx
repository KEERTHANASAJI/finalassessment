import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Expense from './component/Expense';
import ExpenseForm from './component/ExpenseForm';
import ExpenseDashboard from './component/ExpenseDashboard';
import Home from './component/Home';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/dashboard' element={<ExpenseDashboard/>}/>
      </Routes>
    </Router>
  );
}

export default App;