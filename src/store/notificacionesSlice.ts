import type { StateCreator } from "zustand";
import type { FavoritosSliceType } from "./favoritosSlice";


type Notificacion = {
    text: string,
    error: boolean, 
    show: boolean
}
export type NotificacionesSliceType = {
    notificacion : Notificacion
    showNotificacion: (payload : Pick<Notificacion, 'text' | 'error'>) => void
    hideNotificacion: () => void
}


export const createNotificacionesSlice : StateCreator<NotificacionesSliceType & FavoritosSliceType, [], [], NotificacionesSliceType> = (set,get) => ({
    notificacion: {
        text: '',
        error: false,
        show: false
    },
    showNotificacion: (payload) => {
        set(() => ({
            notificacion: {
                text: payload.text,
                error: payload.error,
                show: true
            }
        }))
        setTimeout(() => {
            get().hideNotificacion()
        }, 5000);
    },
    hideNotificacion: () => {
        set(() => ({
            notificacion: {
                text: '',
                error: false,
                show: false
            }
        }))
    }
})