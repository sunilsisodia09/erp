import { useState } from "react";
import "../../styles/membership.css";

function AddMembership(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [duration,setDuration] = useState("6 Months");

const handleSubmit = () => {

if(!name || !email){
alert("All fields are required");
return;
}

const memberships =
JSON.parse(localStorage.getItem("memberships")) || [];

memberships.push({
id: Date.now(),
name,
email,
duration
});

localStorage.setItem("memberships",JSON.stringify(memberships));

alert("Membership Added Successfully");

setName("");
setEmail("");
setDuration("6 Months");

};

return(

<div id="library-add-membership-page">

<h2 className="membership-title">Add Membership</h2>

<div className="membership-form">

<input
className="membership-input"
placeholder="Member Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
className="membership-input"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<select
className="membership-select"
value={duration}
onChange={(e)=>setDuration(e.target.value)}
>

<option value="6 Months">6 Months</option>
<option value="1 Year">1 Year</option>
<option value="2 Years">2 Years</option>

</select>

<button
className="membership-btn"
onClick={handleSubmit}
>
Submit
</button>

</div>

</div>

)

}

export default AddMembership;