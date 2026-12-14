import React from 'react';
import './index.css';
import ReactDOM from 'react-dom/client';

import Home from './components/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Routes>
      <Route path="/*" element={<Home/>}/>
  </Routes>
  </BrowserRouter>
      
 
);

