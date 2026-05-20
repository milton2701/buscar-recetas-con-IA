import { Dialog, Transition } from "@headlessui/react";
import { Fragment, type JSX } from "react";
import { useAppStore } from "../store/useAppStore";
import type { Receta } from "../types";

export default function Modal() {
  const { infoReceta, modal, closeModal, handleClickFavorite, isFavorite } = useAppStore();

  const renderIngredientes = () => {
    const ingredientes : JSX.Element[] = [];
    for (let i = 1; i <= 6; i++) {
      const ingrediente = infoReceta[`strIngredient${i}` as keyof Receta]
      const medida = infoReceta[`strMeasure${i}` as keyof Receta]

      if (ingrediente && medida) {
        ingredientes.push(
          <ul key={i} className="text-lg font-light">
            {ingrediente} - {medida}
          </ul>
        )
      }
    }
    return ingredientes
  }

  return (
    <>
      <Transition appear show={modal} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black opacity-92" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl sm:p-6">
                  <Dialog.Title
                    as="h3"
                    className="text-gray-900 text-4xl font-extrabold my-5 text-center"
                  >
                    {infoReceta.strDrink}
                  </Dialog.Title>
                  <img src={infoReceta.strDrinkThumb} alt={`Imagen de ${infoReceta.strDrink}`} 
                  className="mx-auto w-96 rounded-md"
                  />

                  <Dialog.Title
                    as="h3"
                    className="text-gray-900 text-2xl font-extrabold my-5"
                  >
                    Ingredientes y Cantidades
                  </Dialog.Title>
                  {renderIngredientes()}
                  <Dialog.Title
                    as="h3"
                    className="text-gray-900 text-2xl font-extrabold my-5"
                  >
                    Instrucciones
                  </Dialog.Title>
                  <p className="text-lg font-light"> {infoReceta.strInstructions} </p>
                  <div className="mt-5 flex justify-between gap-4">
                    <button type="button"
                    className="bg-red-600 text-white font-bold p-3 rounded-md hover:bg-red-700 w-full cursor-pointer"
                    onClick={closeModal}
                    >
                      Cerrar
                    </button>
                    <button type="button"
                    className="bg-orange-600 text-white font-bold p-3 rounded-md hover:bg-orange-800 w-full cursor-pointer"
                    onClick={() => {handleClickFavorite(infoReceta)}}
                    >
                      { isFavorite(infoReceta.idDrink) ? "Eliminar de Favoritos" : "Agregar a Favoritos" }
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
