import { useState,useEffect } from "react";
import "../../styles/forms.css";

function PayFine(){

const [fine,setFine] = useState(0);
const [paid,setPaid] = useState(false);

useEffect(()=>{

const issue = new Date(JSON.parse(localStorage.getItem("issuedBook")).issueDate);
const ret = new Date(localStorage.getItem("returnDate"));

const days = Math.floor((ret - issue)/(1000*60*60*24));

if(days > 15){

setFine((days-15)*10);

}

},[]);

return(

<div className="form-container">

<h2>Pay Fine</h2>

<p>Fine Amount: ₹{fine}</p>

<label>

<input
type="checkbox"
checked={paid}
onChange={()=>setPaid(!paid)}
/>

Fine Paid

</label>

<button disabled={fine>0 && !paid}>

Complete Transaction

</button>

</div>

)

}

export default PayFine;