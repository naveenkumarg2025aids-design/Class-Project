import {useEffect, useState }from "react"
import API from "../component/api";

function Dashboard() {
    const [userdata,setUserdata] = useState(null);
    const [error, setError] = useState("")

    useEffect(() =>{
        const getUser = async () => {
            try {
                const token = localStorage.getItem("token")
                const response = await API.get("/api/users/getUserById", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                setUserdata(response.data.data)
            } catch (requestError) {
                setError(requestError.response?.data?.message || "Unable to load user details")
            }
        }
        getUser()
    }, [])

    return (
        <>
        {error && <div>{error}</div>}
        {userdata && (
            <>
                <div>{userdata.name}</div>
                <div>{userdata.email}</div>
            </>
        )}
        </>
      );
}

export default Dashboard;