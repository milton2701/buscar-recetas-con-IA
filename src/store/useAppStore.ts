import { create } from 'zustand';
import  { crearRecetaSlice, type RecetaSliceType } from './recetaSlice';
import { createFavoritesSlice, type FavoritosSliceType } from './favoritosSlice';
import { devtools } from 'zustand/middleware';
import  { createNotificacionesSlice, type NotificacionesSliceType } from './notificacionesSlice';
import  { type AiSliceType, createAiSlice } from './aiSlice';



export const useAppStore = create<RecetaSliceType & FavoritosSliceType & NotificacionesSliceType & AiSliceType>()(devtools((...a) => ({
    ...crearRecetaSlice(...a),
    ...createFavoritesSlice(...a),
    ...createNotificacionesSlice(...a),
    ...createAiSlice(...a)
})))