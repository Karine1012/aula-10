import { useState } from "react";
export default function AcessoBancario() {
    const [condicao, setAberto] = useState("");
    return (
        <div><p>Seu acesso bancario {condicao ? " bem vindo ao Dashboard" : "fazer login"}</p>
            <button onClick={() => setAberto(!condicao)}>
                {condicao ? "Fechar" : "Entrar"}</button>
        </div>
    )
}