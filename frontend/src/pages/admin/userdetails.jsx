
import { useEffect, useState } from "react"
import API from "../../component/api";

function Userdetails() {
    const [users, setUsers] = useState([])
    const [error, setError] = useState("")

    useEffect(() => {
        const getUsers = async () => {
            try {
                const token = localStorage.getItem("token")
                const response = await API.get("/api/users/getUsers", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                setUsers(response.data.data)
            } catch (requestError) {
                setError(requestError.response?.data?.message || "Unable to load users")
            }
        }
        getUsers()
    }, [])

    return (
        <div>
            <h1>User Details</h1>
            {error && <div>{error}</div>}
            {users.map((user) => (
                <div key={user._id}>
                    {user.name} - {user.email} - {user.age}
                </div>
            ))}
        </div>
    )
}

export default Userdetails;