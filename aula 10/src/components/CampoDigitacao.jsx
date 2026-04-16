import { useState } from "react";
export default function CampoDigitacao() {
    const [termo, setTexto] = useState("");
    return (
        <div><p>Alguma coisa (termo)</p>
            <input 
            type="text"
            value={termo} 
            onChange={(event) => setTexto(event.target.value)} />
        </div>
    )
}