
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import AddJob from './pages/AddJob'
import JobList from './pages/JobList'
import ViewJob from './pages/ViewJob'
import Pnf from './pages/Pnf'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/addjob' element={<AddJob/>}/>
      <Route path='/jobs' element={<JobList/>}/>
      <Route path='/jobs/:id' element={<ViewJob/>}/>
      <Route path='/*' element={<Pnf/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
