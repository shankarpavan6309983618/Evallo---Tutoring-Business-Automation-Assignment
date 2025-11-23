import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Employees from './pages/Employees';

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{padding:10}}>
        <Link to='/'>Employees</Link>{" | "}
        <Link to='/login'>Login</Link>{" | "}
        <Link to='/register'>Register Org</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Employees />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}
