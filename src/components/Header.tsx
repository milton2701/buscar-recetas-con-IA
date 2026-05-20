import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";

export default function Header() {
  const { pathname } = useLocation();

  const { fetchCategories, categories, searchRecetas, showNotificacion } =
    useAppStore();

  const isHome = useMemo(() => pathname === "/", [pathname]);

  const [buscarFiltro, setBuscarFiltro] = useState({
    ingredient: "",
    category: "",
  });

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setBuscarFiltro({
      ...buscarFiltro,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (Object.values(buscarFiltro).includes("")) {
      showNotificacion({
        text: "Todos los campos son obligatorios",
        error: true,
      });
      return;
    }
    searchRecetas(buscarFiltro);
  };

  return (
    <header
      className={
        isHome ? "bg-[url('/bg.jpg')] bg-cover bg-center" : "bg-slate-800"
      }
    >
      <div className="mx-auto container px-5 py-16">
        <div className="flex justify-between items-center">
          <div>
            <img className="w-32" src="/logo.svg" alt="logotipo" />
          </div>

          <nav className="flex gap-4">
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "text-orange-300 uppercase font-bold"
                  : "text-white uppercase font-bold"
              }
              to="/"
            >
              Inicio
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "text-orange-300 uppercase font-bold"
                  : "text-white uppercase font-bold"
              }
              to="/favoritos"
            >
              Favoritos
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "text-orange-300 uppercase font-bold"
                  : "text-white uppercase font-bold"
              }
              to="/generar-ia"
            >
              Generar con IA
            </NavLink>
          </nav>
        </div>
        {isHome && (
          <form
            onSubmit={handleSubmit}
            className="md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg
                        shadow space-y-6
                        "
          >
            <div className="space-y-4">
              <label
                htmlFor="ingredient"
                className="block text-white uppercase font-bold text-lg"
              >
                Nombre o Ingredientes{" "}
              </label>
              <input
                id="ingredient"
                name="ingredient"
                type="text"
                value={buscarFiltro.ingredient}
                className="p-3 w-full rounded-lg focus:outline-none bg-white"
                placeholder="Nombre o Ingrediente. Ej. Tequila, Cafe, Soda"
                onChange={handleChange}
              />
            </div>

            <div className="space-y-4">
              <label
                htmlFor="ingredient"
                className="block text-white uppercase font-bold text-lg"
              >
                Categoria{" "}
              </label>
              <select
                id="category"
                name="category"
                className="p-3 w-full rounded-lg focus:outline-none bg-white"
                onChange={handleChange}
                value={buscarFiltro.category}
              >
                <option value="">-- Selecciona una Categoria --</option>
                {categories.drinks.map((cat) => (
                  <option key={cat.strCategory} value={cat.strCategory}>
                    {cat.strCategory}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="submit"
              value="Buscar recetas"
              className="cursor-pointer bg-white hover:bg-gray-200 text-black font-bold w-full py-2 rounded-lg"
            />
          </form>
        )}
      </div>
    </header>
  );
}
