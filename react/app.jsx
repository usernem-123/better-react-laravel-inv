import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from "./Themecontext"
import Auth from "./page/auth"
import Landing from "./page/index"
import Dashboard from "./page/main"
import Settings from "./page/settings"
import Stocks from "./page/stocks"
import Users from "./page/users"

createRoot(document.getElementById('app')).render(
  <ThemeProvider>
    <Router>
      <Routes>
        <Route path='/auth' element={<Auth/>} />
        <Route path='/' element={<Landing />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/stocks' element={<Stocks />} />
        <Route path='/users' element={<Users />} />
        <Route path='/settings' element={<Settings />} />
      </Routes>
    </Router>
  </ThemeProvider>
)