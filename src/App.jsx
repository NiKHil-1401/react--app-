
import { Link, NavLink } from 'react-router-dom'
import { Routes,Route } from 'react-router-dom'
import ColorChange from './components/colorChange.jsx'
import PasswordRandom from './components/PasswordRandom.jsx'
import Currency from './components/currency.jsx'
import Assemble from './useContext/Asamble.jsx'
import TodoApp from './Todo app/TodoApp.jsx'




function App() {
  return (
    <div className="font-sans">
      <nav className="bg-gray-900 text-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="text-2xl font-bold">
              React Apps
            </Link>
            <div className="flex gap-x-8">
              <NavLink to="/" className={({ isActive }) => `hover:text-blue-400 transition-colors duration-300 ${isActive ? "text-blue-400" : ""}`}>
                Color Changer
              </NavLink>
              <NavLink to="/Password" className={({ isActive }) => `hover:text-blue-400 transition-colors duration-300 ${isActive ? "text-blue-400" : ""}`}>
                Password Gen
              </NavLink>
              <NavLink to="/currency" className={({ isActive }) => `hover:text-blue-400 transition-colors duration-300 ${isActive ? "text-blue-400" : ""}`}>
                Currency Conv
              </NavLink>
              <NavLink to="/useContext" className={({ isActive }) => `hover:text-blue-400 transition-colors duration-300 ${isActive ? "text-blue-400" : ""}`}>
                useContext
              </NavLink>
              <NavLink to="/todoApp" className={({ isActive }) => `hover:text-blue-400 transition-colors duration-300 ${isActive ? "text-blue-400" : ""}`}>
                Todo App
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<ColorChange />} />
          <Route path="/Password" element={<PasswordRandom />} />
          <Route path="/currency" element={<Currency />} />
          <Route path="/useContext" element={<Assemble />} />
          <Route path="/todoApp" element={<TodoApp />} />
        </Routes>
      </main>
    </div>
  );
}
export default App
