import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import { lazy, Suspense } from "react";

const IndexPage = lazy(() => import("./views/IndexPage"));
const FavoritesPages = lazy(() => import("./views/FavoritesPages"));
const GenerateAI = lazy(() => import("./views/GenerateAI"));

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <Suspense fallback="Cargando...">
                <IndexPage />
              </Suspense>
            }
          />
          <Route
            path="/favoritos"
            element={
              <Suspense fallback="Cargando...">
                <FavoritesPages />
              </Suspense>
            }
          />
          <Route
            path="/generar-ia"
            element={
              <Suspense fallback="Cargando...">
                <GenerateAI />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
