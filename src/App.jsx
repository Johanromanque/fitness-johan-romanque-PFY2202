import { HashRouter, Route, Routes } from 'react-router';
import { MainLayout } from './components/templates/MainLayout';
import { Inicio } from './pages/Inicio';
import { Entrenamientos } from './pages/Entrenamientos';
import { DetalleEntrenamiento } from './pages/DetalleEntrenamiento';
import { PaginaNoEncontrada } from './pages/PaginaNoEncontrada';

export default function App() {
  return (
    <HashRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/entrenamientos" element={<Entrenamientos />} />
          <Route path="/entrenamientos/:entrenamientoId" element={<DetalleEntrenamiento />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </MainLayout>
    </HashRouter>
  );
}
