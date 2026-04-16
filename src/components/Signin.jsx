import { Link } from "react-router-dom";
const Signin = ()=>{
   return(
          <div className="row justify-content-center mt-4">
          <div className="col-md-6 card shadow p-4">
              <h2>Sign up</h2>
              <form action="">
                 
                  <input type="email" className="form-control" placeholder="Enter Email" required />
                  <br />
  
                  <input type="password" className="form-control" placeholder="Enter password" required/>
                  <br />
  
                  <button type="submit" className="btn btn-primary">
                      Sign in
                  </button>
  
              </form>
  
              Don't have an account? <Link to = '/signup'>Sign up</Link>
          </div>
  
      </div>
      )
}
export default Signin;