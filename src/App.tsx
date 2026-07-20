import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import ResultadoPrioridade from './pages/ResultadoPrioridade'
import ResultadoQualificada from './pages/ResultadoQualificada'
import ResultadoPotencial from './pages/ResultadoPotencial'
import ResultadoSemPerfil from './pages/ResultadoSemPerfil'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/resultado/prioridade" element={<ResultadoPrioridade />} />
      <Route path="/resultado/qualificada" element={<ResultadoQualificada />} />
      <Route path="/resultado/potencial" element={<ResultadoPotencial />} />
      <Route path="/resultado/sem-perfil" element={<ResultadoSemPerfil />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
