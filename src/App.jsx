import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import PresidentProfile from './components/PresidentProfile'
import Analytics from './components/Analytics'
import Sources from './components/Sources'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/president/:id" element={<PresidentProfile />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/sources" element={<Sources />} />
      </Routes>
    </BrowserRouter>
  )
}
