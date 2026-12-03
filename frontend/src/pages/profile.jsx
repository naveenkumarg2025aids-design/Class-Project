import { useEffect,useState } from "react";
import API from "../component/api";

function Profile(){
    const[userdata,setUserdata] = useState(null);
    const[error,setError] = useState("");

    useEffect(() => {

        const getUsers = async () => {
            try {
                const token = localStorage.getItem("token");
                try{
                    const token = localStorage.getItem("token");
                    const response = await API.get("/api/users/getUserById",{
                        header : {
                            Authorization : `Bearer ${token}`
                        }
                    });

                    setUserdata(response)
                }
            }
        }
    })
}