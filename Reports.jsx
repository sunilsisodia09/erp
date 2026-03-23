import { useState, useEffect } from "react";
import { getBooks, saveBooks } from "../../data/bookService";
import "../../styles/reports.css";

function Reports({ role, username }){

const [records,setRecords] = useState([]);

useEffect(()=>{

const data = JSON.parse(localStorage.getItem("issuedBooks")) || [];

if(role === "admin"){
setRecords(data);
}else{
const userBooks = data.filter((b)=>b.user === username);
setRecords(userBooks);
}

},[]);


const returnBook = (index) => {

let data = JSON.parse(localStorage.getItem("issuedBooks"));

if(!data[index].returned){

data[index].returned = true;

const books = getBooks();

const updatedBooks = books.map((b)=>{

if(b.serial === data[index].serial){
return {...b, available:true};
}

return b;

});

saveBooks(updatedBooks);

localStorage.setItem("issuedBooks",JSON.stringify(data));

alert("Book Returned");

window.location.reload();

}

};


return(

<div id="library-reports-page">

<h2 className="reports-title">Reports</h2>

<table className="reports-table">

<thead>
<tr>
<th>Book</th>
<th>Author</th>
<th>Serial</th>
<th>Issue Date</th>
<th>Return Date</th>
<th>Status</th>
<th>Fine</th>
{role === "user" && <th>Action</th>}
</tr>
</thead>

<tbody>

{records.map((b,index)=>{

let fine = 0;

if(!b.returned){

const today = new Date();
const returnDate = new Date(b.returnDate);

if(today > returnDate){

const days = Math.ceil((today-returnDate)/(1000*60*60*24));
fine = days * 5;

}

}

return(

<tr key={index}>

<td>{b.name}</td>
<td>{b.author}</td>
<td>{b.serial}</td>
<td>{b.issueDate}</td>
<td>{b.returnDate}</td>

<td>{b.returned ? "Returned" : "Issued"}</td>

<td>
{fine > 0 ? `₹${fine}` : "0"}
</td>

{role==="user" && !b.returned && (

<td>
<button
className="return-btn"
onClick={()=>returnBook(index)}
>
Return
</button>
</td>

)}

</tr>

)

})}

</tbody>

</table>

</div>

)

}

export default Reports;