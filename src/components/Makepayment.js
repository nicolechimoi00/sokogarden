import { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from 'axios';


const Makepayment = () => {
    // extract the location of the received request

    const {product} = useLocation().state || {};

    // create a hook to hold phone number

    const [phone, setPhone] = useState("");

    // hook to hold amount

    const [message, setMessage] = useState("");

    // create a submit function

    const submit = async (e) => {
        e.preventDefault();  //prevents default actions

        //update the state using the set message function

        setMessage("Please wait as we process your request");

        // create an object of the FormData()
        data.append('phone', phone);
        data.append('amount', product.product_cost);

        // post the data to the api
        const response = await axios.post("https://nicole.alwaysdata.net/api/mpesa_payment", data)

        setMessage('Please complete payment on yo phone')
        
    }

    return(
        <div>
            <h1>LIPA NA MPESA</h1>
            <p> Product Name : {product.product_name} </p>
            <p> Product Cost : {product.product_cost} </p>
       

            <form onSubmit={submit}> 
                {message} <br />
                <input
                type="text"
                placeholder="Enter yo phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                />
                <br /> <br />
                <button className="btn btn-dark"> Makepayment </button>
            </form>
         </div>
    )

}
export default Makepayment;