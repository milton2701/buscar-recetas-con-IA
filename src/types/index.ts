
import { categoriesAPIResponseSchema, RecetaByCAtegoryResponseSchema, RecetasByCAtegoryResponseSchema, RecipeAPIResponseSchema, searchRecetaSchema } from "../schemas/receta-schema"
import { z } from 'zod'


export type Categories = z.infer<typeof categoriesAPIResponseSchema>

export type searchReceta = z.infer<typeof searchRecetaSchema>

export type Recetas = z.infer<typeof RecetasByCAtegoryResponseSchema>


export type Receta = z.infer<typeof RecetaByCAtegoryResponseSchema>

export type InfoReceta = z.infer<typeof RecipeAPIResponseSchema >