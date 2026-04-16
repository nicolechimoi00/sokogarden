import {Link} from 'react-router-dom'; //for navigation or routing
import { useState } from 'react'; //for state management
import axios from "axios"; //used to access the API
const Signup = ()=> {
    //Initializze the variables
    const [username, setUsername]= useState("");
    const [email,setEmail] = useState("");
    const [password, setPassword]= useState("");
    const [phone,setPhone]= useState("");

    const[success, setSuccess]= useState('');
    const[error, setError]= useState('');
    const [loading, setLoading]= useState('');
    // an arrow function to submit user data 
    const submit = async(e)=>{
        e.PreventDefault() //Prevent default JS actions e.g submit
        
        
   try {
            //let the user their details
            //update the user details using the hooks
            //create an object called Formdata()
            const data = new FormData();
            data.append ('username',username);
            data.append('email', email);
            data.append('passwd',password);
            data.append('phone',phone);

            //post the data to the API
            //Create an object to store the API details
            const response = await axios.post("https://jeff.alwaysdata.net/api/signup", data);
               
            //set state to loading
            setLoading('Loading', loading);
            setError('error',error);
            setSuccess('Success',success);
            //Clear the input fields
            setUsername("");
            setEmail("");
            setPassword("");
            setPhone("");

        }
        catch(error){
            setLoading("");
            setError(error.message);
        }   
    }
    return(
        <div className="row justify-content-center mt-4">
        <div className="col-md-6 card shadow p-4">
            <h2>Sign up</h2>
            <form action="" onSubmit={submit}>
                {loading}
                {error}
                {success}
                <input type="text" className = 'form-control' value={username} onChange={(e)=> setUsername(e.target.username)} placeholder='Enter Username' required/>
                <br />

               <input type="email" className="form-control" value={email} onChange={(e)=>setEmail(e.target.email)} placeholder="Enter Email" required />
                <br />

                <input type="password" className="form-control" value={password} onChange={(e)=>setPassword(e.target.password)}placeholder="Enter password" required/>
                <br />

                <input type="text" className="form-control" value={phone} onChange={(e)=>setPhone(e.target.phone)} placeholder="Enter phone number" required/>
                <br />

                <button type="submit" className="btn btn-secondary">
                    Create account
                </button>

            </form>

            Already have an account? <Link to = '/signin'>Sign in</Link>
        </div>

    </div>
    )
}

export default Signup;