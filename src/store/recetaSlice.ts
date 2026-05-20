import type { StateCreator } from "zustand"
import { getCategories, getRecetasByCategory, getRecetaById } from "../services/RecetaService"
import type { Categories, InfoReceta, Receta, Recetas, searchReceta } from "../types"
import type { FavoritosSliceType } from "./favoritosSlice"


export type RecetaSliceType = {
    categories: Categories
    fetchCategories: () => Promise<void>
    modal: boolean
    searchRecetas: (searchFilter: searchReceta) => Promise<void>,
    recetas: Recetas,
    getInfoRecetabyId: (id: Receta["idDrink"]) => void,
    infoReceta: InfoReceta
    closeModal: () => void
}

export const crearRecetaSlice : StateCreator<RecetaSliceType & FavoritosSliceType, [], [], RecetaSliceType> = (set) => ({
    categories: {
        drinks: []
    },
    modal: false,
    recetas: {
        drinks: []
    },
    infoReceta: {} as InfoReceta,
    fetchCategories: async () => {
       const categories = await getCategories()

       set ({
            categories
       })


    },
    searchRecetas: async (searchFilter) => {
        const recetas =  await getRecetasByCategory(searchFilter)

        set({
            recetas
        })
    },
    getInfoRecetabyId: async (id) => {
        const infoReceta = await getRecetaById(id)
        set({
            infoReceta,
            modal: true
        })
    }, 
    closeModal: () => {
        set({
            modal: false,
            infoReceta: {} as InfoReceta
        })
    }
})