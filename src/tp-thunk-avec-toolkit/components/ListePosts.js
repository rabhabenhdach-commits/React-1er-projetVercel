import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts } from '../redux/actions/actionsPosts'

function ListePosts() {
    const dispatch = useDispatch()
    const { loading, posts, error } = useSelector(state =>state.posts)
    useEffect(() => {
        dispatch(fetchPosts())
    }, [dispatch])
    if(loading)
         return (
            <div className="d-flex justify-content-center mt-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    if(error)
        return <div className='alert alert-danger'>Error: {error.message}</div>

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Liste des Posts</h1>
            <div className='row'>
                {
                    posts.map(p => {
                        return (
                            <div key={p.id} className='col-md-4 mb-3'>
                                <div className="card h-100">
                                    <div className="card-body">
                                        <h5 className="card-title">{p.title}</h5>
                                        <p className="card-text">{p.body}</p>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default ListePosts