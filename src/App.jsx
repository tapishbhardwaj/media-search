import React from 'react'
import { Routes , Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import { ToastContainer } from 'react-toastify';

const App = () => {

  return (
    <div className="app-backdrop relative min-h-screen w-full overflow-x-clip text-[#f4f4f8]">
      <Navbar />
      <main className="relative z-10 w-full">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionPage />} />
        </Routes>
      </main>
      <ToastContainer />
    </div>
  )
}

export default App
