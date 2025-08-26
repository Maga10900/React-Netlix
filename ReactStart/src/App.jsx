import { useState, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/landingPage';
import HomePage from './pages/homePage';
import MoviesPage from './pages/moviesPage';
import TvShowsPage from './pages/tvShowsPage';
import DetailPage from './pages/detailsPage';
import Login from './components/L_R/Login';
import Register from './components/L_R/Register';
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LandingPage/>} />
        <Route path='/sign-in' element={<Login/>} />
        <Route path='/sign-up' element={<Register/>} />
        <Route path='/homepage' element={<HomePage/>} />
        <Route path='/details' element={<DetailPage/>} />
        <Route path='/movies' element={<MoviesPage/>} />
        <Route path='/tv-shows' element={<TvShowsPage/>} />
      </Routes>
    </BrowserRouter>

  )
}

export default App