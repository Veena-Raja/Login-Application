import { useState } from "react"
import axios from "axios"; 
import "./Login.css"

function Login()
{


    const API_URL=import.meta.env.VITE_API_URL;

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState();
    const [showPassword,setShowPasswordd]=useState(false);
    const [remember,setRemember]=useState(false);

    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    



    function handleEmail(evt)
    {
        setEmail(evt.target.value);
    }

    
    
    function handlePassword(evt)
    {
        setPassword(evt.target.value);
    }

    
    
    async function handleSubmit(evt)
    {
        evt.preventDefault();
        setError("")

        console.log(email);
        console.log(password);
        console.log(remember);
        if(!API_URL){
            setError("API URL is not configured")
            return;
        }
        //SIGN UP

        if(isSignup){

            if(!name||!email||!password||!confirmPassword){
                setError("Please fill all fields");
                return;
            }

            if(password!==confirmPassword){
                setError("Passwords do not match");
                return;
            }

            try{
                const response =await axios.post(
                    `${API_URL}/signup`,
                    {
                        name,
                        email,
                        password
                    }
                )
                alert(response.data.message);

                //Switch to login after registration
                setIsSignup(false);
                setName("");
                setEmail("");
                setPassword("");
                setConfirmPassword("");
           
            }catch (error){
                
                setError(
                    error.response?.data?.message||
                    "Something went wrong"
                );

            }
        } else {

        

        //Login

        if(email===""||password==="")
        {
            setError("Please enter email and password");
            return;
        }

        try
        {
           const response =await axios.post(
           `${API_URL}/login`,
            {
                email,
                password
            }
           );
            console.log("Success:", response.data);
            alert(`welcome ${response.data.name}!`);

} catch (error) {

     console.log("Full error:", error);
     console.log("Error response:", error.response);
     console.log("Error message:", error.message);

  setError(
    error.response?.data?.message ||
    error.message ||
    "Something went wrong"
  );
}
}    
} 

    return(
            
        <div className="login-container">
           
            <div className="login-card">
            
                 <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>

                <p>
                    {isSignup
                        ? "Please create your account"
                        : "Please login to your account"}
                </p>

           
        
        <form onSubmit={handleSubmit}>

              {isSignup && (
                        <>
                            <label>Name</label>

                            <input
                                type="text"
                                value={name}
                                onChange={(evt) => setName(evt.target.value)}
                                placeholder="Enter your name"
                            />
                        </>
                    )}


            <label>Email</label>

            <input type="Email" 
                    onChange={(evt) => setEmail(evt.target.value)}
                    value={email}
                     placeholder="Enter your email"/>
            <br />

            <div className="password-box">

            <label>Password</label>

                <div className="password-input-row">
            <input type={showPassword? "text":"password"}
                     onChange={(evt) => setPassword(evt.target.value)}
                     value={password}
                      placeholder="Enter your password"/>
            
            <button type="button"
                    onClick={() => setShowPasswordd(!showPassword)}>
                    {showPassword? "Hide Password":"Show Password"}
            </button>
            </div>
             
            </div>  

                                {isSignup && (
                        <>
                            <label>Confirm Password</label>

                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(evt) =>
                                    setConfirmPassword(evt.target.value)
                                }
                                placeholder="Confirm your password"
                            />
                        </>
                    )}

                    {!isSignup && (    
           
           
            <div className="options"> 
                 <div className="remember-me">
                 <input type="checkbox" 
                 checked={remember}
                 onChange={(evt)=>setRemember(evt.target.checked)} />
                 
                 <label> Remember Me </label>
                 </div>
                 
                 <a href="#">Forget Password</a>

             </div>
                    )}


              {error && <p className="error">{error}</p>}
            
            <button type="submit" className="login-button">
                        {isSignup ? "Sign Up" : "Login"}
                    </button>

                </form>

            <p className="auth-switch">
                    {isSignup
                        ? "Already have an account?"
                        : "Don't have an account?"}

                    <button
                        type="button"
                        onClick={() => {
                            setIsSignup(!isSignup);
                            setError("");
                            setPassword("");
                            setConfirmPassword("");
                        }}
                    >
                        {isSignup ? "Login" : "Sign Up"}
                    </button>
                </p>

            </div>

        </div>
    );
}

export default Login;