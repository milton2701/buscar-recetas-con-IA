import Header from "../components/Header";
import {Outlet} from 'react-router-dom'
import Modal from "../components/Modal";
import { useAppStore } from "../store/useAppStore";
import { useEffect } from "react";
import Notification from "../components/Notification";


export default function Layout() {
    const { loadFromlocalStorage } = useAppStore()

    // Cargar favoritos desde localStorage al montar el componente
    useEffect(()=> {
        loadFromlocalStorage()
    }, [loadFromlocalStorage])

    return (
        <>
            <Header />

            <main className="container mx-auto py-16">
                <Outlet />
            </main>

            <Modal/>

            <Notification/>
        </>
    )
}
