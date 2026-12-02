import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import RotaPrivada from './components/PrivateRoute/PrivateRoute';
import Login from './pages/Login/Login';
import Entregas from './pages/Entregas/Entregas';
import AdminEntregas from './pages/AdminEntregas/AdminEntregas';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/entregas"
        element={
          <RotaPrivada>
            <Entregas />
          </RotaPrivada>
        }
      />
      <Route
        path="/admin/entregas"
        element={
          <RotaPrivada>
            <AdminEntregas />
          </RotaPrivada>
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
