import type { StateCreator } from "zustand";
import type { Receta } from "../types";
import { type NotificacionesSliceType } from "./notificacionesSlice";
import type { RecetaSliceType } from "./recetaSlice";

export type FavoritosSliceType = {
    favorites: Receta[]
    handleClickFavorite: (receta: Receta) => void
    isFavorite : (id: Receta["idDrink"]) => boolean
    loadFromlocalStorage: () => void
}


export const createFavoritesSlice : StateCreator<FavoritosSliceType & NotificacionesSliceType & RecetaSliceType, [], [], FavoritosSliceType> = (set, get) => ({
    favorites: [],
    handleClickFavorite: (receta) => {

        const {showNotificacion, closeModal} = get()

        if(get().isFavorite(receta.idDrink)){
            set((state) => ({
                favorites: state.favorites.filter(fav => fav.idDrink !== receta.idDrink)
            }))
            showNotificacion({
            text: "Receta eliminada de favoritos",
            error: true
        })
        }else{
            set((state) => ({
                favorites: [...state.favorites, receta]
            }))
            showNotificacion({
                text: "Receta agregada a favoritos",
                error: false
            })
        }
        closeModal()
        localStorage.setItem("favoritos", JSON.stringify(get().favorites))
    }, 
    isFavorite: (id) => {
        return get().favorites.some(fav => fav.idDrink === id)
    },
    loadFromlocalStorage: () => {
        const favoritos = localStorage.getItem("favoritos")
        if(favoritos){
            set({
                favorites: JSON.parse(favoritos)
            })
        }
    }
})