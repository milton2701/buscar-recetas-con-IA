import { useMemo } from "react";
import DrinkCard from "../components/DrinkCard";
import { useAppStore } from "../store/useAppStore";

export default function FavoritesPages() {
  const { favorites } = useAppStore();

  const hasFavorites = useMemo(() => favorites.length, [favorites]);

  return (
    <>
      <h1 className="text-6xl font-extrabold">Favoritos</h1>
      {hasFavorites ? (
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 my-10 gap-10">
          {favorites.map((receta) => (
            <DrinkCard key={receta.idDrink} receta={receta} />
          ))}
        </div>
      ) : (
        <p className="text-2xl font-bold text-center mt-10">
          No tienes favoritos aún
        </p>
      )}
    </>
  );
}
