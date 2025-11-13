import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentTestPage from "./pages/StudentTestPage";

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Главная</div>} />
        {/* Маршрут детальной страницы теста по id */}
        <Route path="student/test/:id" element={<StudentTestPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
