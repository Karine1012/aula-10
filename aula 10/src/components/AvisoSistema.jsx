export default function AvisoSistema({mensagem, corAlerta}) {
    return (
        <div style={{ background: corAlerta, padding: "10px" }}>
            <h2>{mensagem}</h2>
        </div>
    )
}
