import axios from 'axios'
import React, { use, useEffect, useState } from 'react'
import ChercherPost from './ChercherPost'
import AffichagePost from './AffichagePost'

function App() {
    const [id, setId] = useState()
    const [posts, setPosts] = useState([])
    const [filteredPost, setFilteredPost] = useState([])
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/posts')
            .then((response) => {
                setPosts(response.data)
            })
            .catch((error) => {
                console.log('Error fetching posts:', error)
            })
    }, [])
    useEffect(() => {
        setFilteredPost(posts.filter(post => post.id == id))
    }, [id,posts])

    return (
        <div>
            <ChercherPost setPostId={setId} />
            <AffichagePost post={filteredPost[0]} />
        </div>
    )
}

export default App