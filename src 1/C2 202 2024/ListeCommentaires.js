import axios from 'axios'
import React, { useEffect, useState } from 'react'

function ListeCommentaires({ id }) {
    const [comments, setComments] = useState([])
    const [filteredComments, setFilteredComments] = useState([])

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/comments')
            .then((response) => {
                setComments(response.data)
            })
            .catch((error) => {
                console.log('Error fetching comments:', error)
            })
    }, [])

    useEffect(() => {
        setFilteredComments(comments.filter(comment => comment.postId == id))
    }, [comments])

    return ( 
        <div>
            <h2>Commentaires:</h2>
            {
                filteredComments
                    ? <ul>
                        {filteredComments.map(comment => (
                            <li key={comment.id}>
                                <p><strong>{comment.name}</strong> ({comment.email})</p>
                                <p>{comment.body}</p>
                            </li>
                        ))}
                    </ul>
                    : <p>Aucun commentaire à afficher</p>
            }
        </div>
    )
}

export default ListeCommentaires