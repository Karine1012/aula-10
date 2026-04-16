import { useState } from "react";
export default function ContadorDeLike() {
    const [likes, setLikes] = useState(0);
    return (
        <div>
            <p>likes: {likes}</p>
            <button onClick={() => setLikes(likes + 1)}>Clique aqui</button>
        </div>
    )
}