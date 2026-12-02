import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import API from '../component/api'



function Login() {

    //const [email, setEmail] = useState("")
    //const [password, setPassword] = useState("")

    const navigate = useNavigate()
    const location = useLocation()
    const[logindata,setlogindata] = useState({
        email :"",
        password:""
    })
    const registerdata = location.state

    function handleChange(e){
        e.preventDefault();
        setlogindata({
            ...logindata,
            [e.target.name]:e.target.value
        })
    }

    const handlesubmit = async (event) => {
    event.preventDefault();
    try{
      const response = await API.post("/api/users/login", logindata)
      if(response.data.success === true){

        localStorage.setItem("token",response.data.token)
        alert("login success");
        console.log("It's Successfully logined")
        navigate("/dashboard", {state: response.data.user})
      }
    } catch(error){
      console.log(error.response.data);
    }
  };

    return (
        <div>
            <h1>Login Page</h1><br></br>

            <form onSubmit={handlesubmit}>
                <label></label>
                <input type="email" placeholder="Enter your email" name="email" onChange={handleChange}/>
                <br /><br />
                <input type="password" placeholder="Enter your  password" name="password" onChange={handleChange} />
                <br /><br />
                <button type="submit">Login</button>
                
            </form>
        </div>
    )
}

export default Login