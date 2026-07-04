import { useState } from 'react'
import Login from './Pages/Login'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Overview from './Pages/Overview';
import Assignment from './Pages/Assignment';
import Circular from './Pages/Circular';
import Events from './Pages/Events';
import InternalMarks from './Pages/Internalmarks';
import PayDues from './Pages/Paydues';
import DownloadNotes from './Pages/Downloadnotes';
import DuesApproval from './Pages/Duesapproval';
import SemesterResult from './Pages/Semesterresult';
import TimeTable from './Pages/Timetable';
import Transaction from './Pages/Transaction';
import Register from './Pages/Register';

function App() {


  return (
    <>
    <Routes>
      <Route path='/Login' element={<Login/>} />
      <Route path='/Register' element={<Register/>} />
      <Route path='/' element={<Overview/>} />
      <Route path='/Assignment' element={<Assignment/>} />
      <Route path='/Circular' element={<Circular/>} />
      <Route path='/Events' element={<Events/>} />
      <Route path='/Internalmarks' element={<InternalMarks/>} />
      <Route path='/Paydues' element={<PayDues/>} />
      <Route path='/Downloadnotes' element={<DownloadNotes/>} />
      <Route path='/Duesapproval' element={<DuesApproval/>} />
      <Route path='/Timetable' element={<TimeTable/>} />
      <Route path='/Semesterresult' element={<SemesterResult/>} />
      <Route path='/transaction' element={<Transaction/>} />
    </Routes>
    </>
  )
}

export default App
