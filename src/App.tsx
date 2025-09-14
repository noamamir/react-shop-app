// import { useState } from 'react'
import './App.css'
import Navbar from "./components/navbar/navbar.tsx";
import ItemList from "./components/item-list/itemList.tsx";
import {useItemStore} from "./stores/itemsStore.ts";
import {useEffect} from "react";
import {ItemDetails} from "./components/item-Details/itemDetails.tsx";

function App() {
    // const [count, setCount] = useState(0)

    const {loadInitialItems, initializeFromUrl} = useItemStore()

    useEffect(() => {
        loadInitialItems()
        initializeFromUrl()
    }, [loadInitialItems, initializeFromUrl])

    return (
        <>
            <div className="height-100vh">
                <header className="navbar-height">
                    <Navbar></Navbar>
                </header>
                <section className="main-page-layout">
                    <div className="">
                        <ItemList/>
                    </div>
                    <div className="">
                        <ItemDetails/>
                    </div>
                </section>

            </div>
        </>
    )
}

export default App
