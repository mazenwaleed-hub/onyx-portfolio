import './App.css'
import { Nav } from './components/Nav'
import { Home } from './pages/Home'
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
    <Nav />

    <Routes>
      <Route index element={<Home />} />
    </Routes>
    </>
  )
}

export default App
