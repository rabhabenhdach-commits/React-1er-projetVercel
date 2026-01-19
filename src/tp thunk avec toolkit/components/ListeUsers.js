import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../redux/reducers/reducerUsers'
import { Link } from 'react-router-dom'

function ListeUsers() {
     
    const dispatch = useDispatch()
    const { users, loading, error } = useSelector(state => state.users)


    useEffect(() => {
        dispatch(fetchUsers())
    }, [dispatch])
    return (
        <div className="container mt-4">
            <h1 className="mb-4">Liste des Utilisateurs</h1>
            {
                loading && <div className="d-flex justify-content-center"><div className="spinner-grow text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>
            }
            {
                !loading && users.length !== 0 &&
                <div className='row'>
                    {
                        users.map((u) => {
                            return <div key={u.id} className='col-md-4 mb-3'>
                                <div className="card h-100">
                                    <div className="card-body">
                                        <h5 className='card-title'>{u.name}</h5>
                                        <p className='card-text'>
                                            Email: {u.email}
                                        </p>
                                        <Link to={`/user/${u.id}/posts`} className='btn btn-primary'>
                                            Afficher Posts
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        })
                    }
                </div>
            }
            {
                !loading && error && <div className='alert alert-danger'>Erreur: {error.message}</div>
            }
        </div>)
}

export default ListeUsers