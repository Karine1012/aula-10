import { useState } from "react";
export default function SenhaSecreta() {
    const [senha, setSenha] = useState("");
    return (
        <div>
            <p>Senha secreta: {senha}</p>
            <input 
                type="password"
                value={senha}
                onChange={(event) => setSenha(event.target.value)} />
        </div>
    )
}