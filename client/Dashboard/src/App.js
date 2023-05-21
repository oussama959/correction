import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import './app.css';
import Sidebar from './Components/SideBarSection/Sidebar';
import Body from './Components/BodySection/Body';

const App = () => {
  return (
    <div className='container'>
      <Router>
        <Sidebar />
        <Body />
      </Router>
    </div>
  )
}

export default App;