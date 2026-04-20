import { useEffect, useState } from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import './App.css'
import { About } from './assets/About'

import { CompoundVisualiser } from './assets/CompoundVisualiser'
import { ExpenseCalculator } from './assets/ExpenseCalculator'
import { FirstGlance } from './assets/FirstGlance'
import { Flatmates } from './assets/FlatmatesListingTracker'
import { SudokuSolver } from './assets/SudokuSolver'
import { TicTacToe } from './assets/TicTacToe'
import { WebSocketApp } from './assets/WebSocketApp'
import { XeroMate } from './assets/XeroMate'
import { Countdown } from './assets/Countdown'
import { WeatherApp } from './assets/WeatherApp'
// import CalendarWeek from './assets/Calendar'

import { Footer } from './assets/Footer'
import { Home } from './assets/Home'
import { NotFound } from './assets/Notfound'

import { Work } from './assets/Work'

const THEME_KEY = 'rk-theme'

function App() {
   const [theme, setTheme] = useState(() => {
      const savedTheme = localStorage.getItem(THEME_KEY)
      if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
   })

   useEffect(() => {
      document.documentElement.setAttribute('data-theme', theme)
      document.documentElement.style.colorScheme = theme
      localStorage.setItem(THEME_KEY, theme)
   }, [theme])

   return (
      <>
         <div className="app-header">
            <div id="linkclass">
               <Link to="/"> Home </Link>
               <label className="theme-switch" aria-label="Toggle dark mode">
                  <input
                     id="theme-toggle-input"
                     type="checkbox"
                     checked={theme === 'dark'}
                     onChange={() => setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'))}
                  />
                  <span className="theme-slider" />
               </label>
            </div>
            <hr />
         </div>

         <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="/work/first-glance" element={<FirstGlance />} />
            <Route path="/work/compound-visualiser" element={<CompoundVisualiser />} />
            <Route path="/work/expense-calculator" element={<ExpenseCalculator />} />
            <Route path="/work/sudoku-solver" element={<SudokuSolver />} />
            <Route path="/work/flatmates-listing-tracker" element={<Flatmates />} />
            <Route path="/work/Tic-Tac-Toe" element={<TicTacToe />} />
            <Route path="/work/web-socket-app" element={<WebSocketApp />} />
            <Route path="/work/Xero-Mate" element={<XeroMate />} />
            <Route path="/work/Countdown" element={<Countdown />} />
            <Route path="/work/weather-app" element={<WeatherApp />} />
            {/* <Route path="/work/Calendar" element={<CalendarWeek />} /> */}
            <Route path="*" element={<NotFound />} />
         </Routes>
         <Footer />


      </>
   )
}

export default App;
