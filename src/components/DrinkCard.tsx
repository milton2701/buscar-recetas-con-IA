import { useAppStore } from "../store/useAppStore"
import { type Receta } from "../types"
type DrinkCardProps = {
    receta: Receta
}

export default function DrinkCard({receta} : DrinkCardProps) {

    const  {getInfoRecetabyId} = useAppStore()

    return (
        <div className="border-0 shadow-lg">
            <div className="overflow-hidden">
                <img className="hover:scale-125 hover:rotate-2 transition-transform" src={receta.strDrinkThumb} alt={`imagen de ${receta.strDrink}`} />
            </div>
            <div className="p-5">
                <h2 className="text-2xl truncate font-black">{receta.strDrink}</h2>
                <button
                className="cursor-pointer font-bold text-lg w-full bg-orange-400 text-white p-3 rounded-lg hover:bg-orange-500 transition-colors"
                type= "button"
                onClick= {()=> getInfoRecetabyId(receta.idDrink)} 
                >
                    ver receta
                </button>
            </div>
        </div>
    )
}
