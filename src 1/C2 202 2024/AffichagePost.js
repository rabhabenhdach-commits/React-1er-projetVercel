import React from 'react'
import ListeCommentaires from './ListeCommentaires'

function AffichagePost({ post }) {
    return (
        <div>
            {
                post ? <div>
                    <p>post id : {post.id}</p>
                    <h1>{post.title}</h1>
                    <p>{post.body}</p>
                    <hr />
                    <ListeCommentaires id={post.id} />
                </div> : <p>Aucun post à afficher</p>
            }
        </div>
    )
}

export default AffichagePost