import React from 'react';

const UsersPage = async() => {
    const data = await fetch('http://localhost:5000/users');
    const users = await data.json();
    return (
        <div>
            <h2>Users data coming soon: {users.length}</h2>
        </div>
    );
};

export default UsersPage;