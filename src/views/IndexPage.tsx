import { useMemo } from "react"
import { useAppStore } from "../store/useAppStore"
import DrinkCard from "../components/DrinkCard"

export default function IndexPage() {

    const {recetas} = useAppStore()


    const hasDrinks = useMemo(() => recetas.drinks.length > 0, [recetas]) 

    return (
        <>
            <h1 className="text-6xl font-extrabold ">Recetas</h1>
            {hasDrinks ?   
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 my-10 gap-10">        
            {recetas.drinks.map((receta) => (
                <DrinkCard 
                key={receta.idDrink}
                receta = {receta}
                />
            ))}
            </div>

            : <p className="my-10 text-center text-2xl">Busca tu receta favorita</p>}
        </>
    )
}
