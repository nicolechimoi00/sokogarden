import { Link } from "react-router-dom";
const Signup =()=> {
    return(
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-4">
                <h2>Sign up</h2>
                <form action="">
                    <input type="text className = 'form-control placeholder="Enter Username required/>

                    <input type="email" className="form-control" placeholder="Enter Email" required />

                    <input type="password" className="form-control" placeholder="Enter password" required/>

                    <input type="text" className="form-control" placeholder="Enter phone number" required/>

                    <button type="submit" className="btn btn-primary">
                        Create account
                    </button>
                </form>
            </div>

        </div>
    )
}

export default Signup;