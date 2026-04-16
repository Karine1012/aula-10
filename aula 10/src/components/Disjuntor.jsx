import { useState } from "react";
export default function Disjuntor() {
    const [estado, setEstado] = useState(false);
    return (
        <div>
            <p>Disjuntor: {estado ? "Ligado" : "Desligado"}</p>
            <button onClick={() => setEstado(!estado)}>
                {estado ? "Desligar" : "Ligar"}
            </button>
        </div>
    )
}