import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { EcommerceStore } from "./pages/EcommerceStore";
import { getCategoryPageElement } from "./pages/CategoryRoutePages";
import { CATEGORY_ROUTE_KEYS, CATEGORY_ROUTES, HOME_ROUTE } from "./routes";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={HOME_ROUTE} element={<EcommerceStore />} />
        {CATEGORY_ROUTES.map((route) => (
          <Route
            key={route.key}
            path={route.path}
            element={getCategoryPageElement(route.key)}
          />
        ))}
        {CATEGORY_ROUTE_KEYS.map((key) => (
          <Route
            key={`alias-${key}`}
            path={`/categories/${key}`}
            element={<Navigate to={`/category/${key}`} replace />}
          />
        ))}
        <Route path="*" element={<Navigate to={HOME_ROUTE} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
