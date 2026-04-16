export default function CrachaVisitante ({nome, acesso}) {
    return (
        <div style={{ background: "lightgray", padding: "10px" }}>
            <h2>{nome}</h2>
            <p>Acesso: {acesso}</p>
        </div>
    )
}