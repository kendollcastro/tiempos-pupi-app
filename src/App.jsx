import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import WeekList from './pages/WeekList';
import TiemposPupi from './pages/TiemposPupi';
import TiemposPupi3 from './pages/TiemposPupi3';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* 🔥 Página principal muestra la lista de semanas */}
        <Route path="/" element={<WeekList />} />

        {/* 🔥 Rutas para las páginas de Tiempos Pupi y Tiempos Pupi #3 */}
        <Route path="/salestracker/:weekId/tiempospupi" element={<TiemposPupi />} />
        <Route path="/salestracker/:weekId/tiempospupi3" element={<TiemposPupi3 />} />

        {/* 🔥 Redirección si la ruta no existe */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
