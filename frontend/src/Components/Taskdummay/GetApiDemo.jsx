import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

export const GetApiDemo = () => {
    const [users, setUsers] = useState([])

    const getUsers = async () => {
        const res = await axios.get("https://node5.onrender.com/user/user/")
        setUsers(res.data.data)
    }

    const deleteUser = async (id) => {
        try {
            await axios.delete(`https://node5.onrender.com/user/user/${id}`)
            
            // Remove deleted user from UI instantly
            setUsers(users.filter((user) => user._id !== id))
            toast.success("User deleted successfully!")
        } catch (error) {
            console.error("Delete error:", error)
            toast.error("Failed to delete user")
        }
    
    }

    useEffect(() => {
        getUsers()
    }, [])

    return (
        <div className="text-center">
            <h1 className="text-red-600 text-2xl font-bold mb-4">GET API DEMO</h1>

            <table className="mx-auto mt-5 w-4/5 border-collapse shadow-lg rounded-lg overflow-hidden">
                <thead className="bg-gray-800 text-white">
                    <tr>
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Delete</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((user, index) => (
                        <tr key={user._id}
                            className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50`}>
                            
                            <td className="px-4 py-3">{user._id}</td>
                            <td className="px-4 py-3 font-medium">{user.name}</td>
                            <td className="px-4 py-3">{user.email}</td>
                            <td className="px-4 py-3">
                                <button
                                    onClick={() => deleteUser(user._id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}