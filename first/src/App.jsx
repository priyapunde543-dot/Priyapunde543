import React from 'react'
import Home from './Home'
import About from './About'
import Book from './Book'
import './App.css'
import {Route,Routes,Link} from 'react-router-dom'
const App = () => {
  return (
   <div className='UU'>
    <div className='AA' >
      <div>
        My Library
      </div>
      <div className='EE'>
        <Link to='/'>Home</Link>
        <Link to='/Book'>Book</Link>
        <Link to='/About'>About</Link>
      </div>
      </div><br></br>
      <div>
        <Routes>
          <Route path='/' element={<Home></Home>}></Route>
          <Route path='/Book' element={<Book></Book>}></Route>
          <Route path='/About' element={<About></About>}></Route> 
        </Routes>
      </div>
      </div>
)
}

export default App
