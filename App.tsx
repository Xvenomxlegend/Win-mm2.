import { Routes, Route } from 'react-router'
import MainLayout from '@/components/MainLayout'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import Coinflip from './pages/Coinflip'
import Jackpot from './pages/Jackpot'
import Upgrader from './pages/Upgrader'
import Roulette from './pages/Roulette'
import Crash from './pages/Crash'
import Marketplace from './pages/Marketplace'
import Wallet from './pages/Wallet'
import Leaderboard from './pages/Leaderboard'
import Affiliates from './pages/Affiliates'
import Admin from './pages/Admin'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Coinflip />} />
        <Route path="/jackpot" element={<Jackpot />} />
        <Route path="/upgrader" element={<Upgrader />} />
        <Route path="/roulette" element={<Roulette />} />
        <Route path="/crash" element={<Crash />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/affiliates" element={<Affiliates />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}
