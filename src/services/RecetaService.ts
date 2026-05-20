import axios from 'axios'
import {categoriesAPIResponseSchema, RecetasByCAtegoryResponseSchema, RecipeAPIResponseSchema} from '../schemas/receta-schema'
import type { Receta, searchReceta } from '../types'


export async function getCategories() {
    const url = 'https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list'
    const {data} = await axios(url)

    const result = categoriesAPIResponseSchema.safeParse(data)


    if (result.success) {
        return result.data
    }
}

export async function getRecetasByCategory(filter :  searchReceta) {

    const url = `https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=${filter.ingredient}&c=${filter.category}`
    const { data } = await axios (url)
    const result = RecetasByCAtegoryResponseSchema.safeParse(data)

    if (result.success) {
        return result.data
    }
}
export async function getRecetaById(id: Receta["idDrink"]) {
    const url = `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`
    const {data} = await axios(url)

    const result = RecipeAPIResponseSchema.safeParse(data.drinks[0])
    
    if (result.success) {
        return result.data
    }
}