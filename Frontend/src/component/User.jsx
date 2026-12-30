
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom';

function User() {

    const [api, setApi] = useState([])

    async function getData() {
        const data = await axios.get("http://localhost:4500/")
        console.log(data.data);
        setApi(data.data.data)
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div>
            <h1>All Data...</h1>
            <NavLink to={"/create"}>Create</NavLink>

            <table border={1} >
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Number</th>
                    <th>Action</th>
                </tr>
                {
                    api.map((items) => {
                        return (
                            <tr>
                                <td>{items.name}</td>
                                <td>{items.email}</td>
                                <td>{items.number}</td>
                                <td>
                                    <button>Edit</button>
                                    <button>Delete</button>
                                </td>
                            </tr>
                        )
                    })
                }
            </table>
        </div>
    )
}

export default User
