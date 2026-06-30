import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ListUsers.css';

const ListUsers = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('http://localhost:4000/api/user/list');
                if (response.data.success) {
                    setUsers(response.data.users);
                } else {
                    console.log(response.data.message);
                }
            } catch (error) {
                console.log("Error fetching users:", error);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="list-users">
            <h2>List of Registered Users</h2>

            <div className="list-table-format title">
                <b>S.No</b>
                <b>Name</b>
                <b>Email</b>
                <b>Phone</b>
            </div>

            {users.map((user, index) => (
                <div className="list-table-format" key={user._id}>
                    <p>{index + 1}</p>
                    <p>{user.name}</p>
                    <p>{user.email}</p>
                    <p>{user.phone}</p>
                </div>
            ))}
        </div>
    );
};

export default ListUsers;
