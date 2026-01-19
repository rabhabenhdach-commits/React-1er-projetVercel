import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../Redux/actions/actions";

function ListUser() {
    const { users, loading } = useSelector((state) => state.users);
    const dispatch = useDispatch();


    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch]);

    if (loading) return <p>Chargement...</p>;

    return (
        <div>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <strong>{user.name}</strong> — {user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListUser;