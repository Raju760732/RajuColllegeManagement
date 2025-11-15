import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Students from './pages/Students';
export default function App(){
  return (
    <BrowserRouter>
      <div style={{padding:20}}>
        <h1>RajuCollegeManagement</h1>
        <nav><Link to='/students'>Students</Link></nav>
        <Routes>
          <Route path='/students' element={<Students />} />
          <Route path='/' element={<div>Welcome! Click Students.</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
