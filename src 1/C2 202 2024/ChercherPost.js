import React from 'react'
import { useState } from 'react'

function ChercherPost({ setPostId }) {
    const [id, setId] = useState();
    return (
        <div>
            <h1>Chercher un post</h1>
            <label>
                ID:
                <input type="text"
                    onChange={(e) => setId(e.target.value)}
                />
            </label>
            <button
                onClick={() => setPostId(id)}
            >
                Rechecher
            </button><br />
            {
                !id && <p>L'id doit être saisi !!!</p>
            }
        </div>
    )
}

export default ChercherPost