import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { fetchPosts } from '../redux/actions/actionsPosts'

function UsersPosts() {
    const { id } = useParams()
    const dispatch = useDispatch()

    const user = useSelector(state => state.users.users.find(user => user.id == id))
    const posts = useSelector(state => state.posts.posts.filter(post => post.userId == id))

    useEffect(() => {
        if (posts.length === 0) {
            dispatch(fetchPosts())
        }
    }, [dispatch, posts.length])

    console.log('Posts:', posts);
    console.log('User:', user);

    if (!user) {
        return <div>User not found</div>
    }

  return (
    <div>
        <h1>Users Posts</h1>
        <h2>Posts de {user.name}</h2>
        <ul>
            {posts.length > 0 ? posts.map((p,i) => 
                <li key={p.id}> 
                    <h3>{i + 1} - {p.title}</h3>
                    <h5>{p.body}</h5>
                </li>
                
            ) : <li>No posts found for this user.</li>}
        </ul>
    </div>
  )
}

export default UsersPosts