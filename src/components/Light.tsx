import { useEffect, useState } from "react";

export default function ModoLight() {
    const [light, setLight] = useState();

    useEffect(() => {
        setLight(false)
    })

    const starLight = () => {
        setLight(light)
        console.log("Value: ", light);
    }
    return (
        <div className="color-scheme">
            <button className="" onClick={starLight}> Ligar Light </button>
        </div>
    )

}