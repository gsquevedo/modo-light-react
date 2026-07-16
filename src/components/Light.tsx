import { useState } from "react";
import "../light.css"

export default function ModoLight() {
    const [light, setLight] = useState(false);

    const toggle = () => {
        setLight(!light)
    }
    return (
        <main className={`page ${light ? "dark" : "light"}`}>
            <button className="btn-mode" onClick={toggle}> Ligar Light </button>
        </main>
    )

}