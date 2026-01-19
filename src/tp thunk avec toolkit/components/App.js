import React from 'react'
import ListePosts from './ListePosts'
import ListeUsers from './ListeUsers'
import { Link, Route, Routes } from 'react-router-dom'
import UsersPosts from './UsersPosts'
import Header from './Header'

function App() {
    return (
        <div>
            <Header/>
            <Routes >
                <Route path='/posts' element={<ListePosts />} />
                <Route path='/users' element={<ListeUsers />} />
                <Route path='/user/:id/posts' element={<UsersPosts />} />

            </Routes>

        </div>)
}

export default App