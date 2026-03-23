import { useState, useEffect } from "react";
import { getBooks, saveBooks } from "../../data/bookService";
import "../../styles/forms.css";

function IssueBook(){

const [books,setBooks] = useState([]);

const [book,setBook] = useState("");
const [author,setAuthor] = useState("");
const [serial,setSerial] = useState("");

const today = new Date().toISOString().split("T")[0];

const defaultReturn = new Date();
defaultReturn.setDate(defaultReturn.getDate()+15);

const [issueDate,setIssueDate] = useState(today);
const [returnDate,setReturnDate] = useState(defaultReturn.toISOString().split("T")[0]);

useEffect(()=>{
setBooks(getBooks());
},[]);


// SEARCH BOOK → AUTO FILL AUTHOR
const handleBookChange = (value) => {

setBook(value);

const foundBook = books.find(
(b)=>b.name.toLowerCase() === value.toLowerCase()
);

if(foundBook){
setAuthor(foundBook.author);
setSerial(foundBook.serial);
}else{
setAuthor("");
setSerial("");
}

};


// ISSUE BOOK
const issueBook = () => {

if(!book || !serial){
alert("Book Name and Serial Number are required");
return;
}

const updatedBooks = [...books];

const selected = updatedBooks.find(
(b)=> b.name.toLowerCase() === book.toLowerCase() &&
b.serial === serial
);

if(!selected){
alert("Book not found");
return;
}

if(!selected.available){
alert("Book already issued");
return;
}

selected.available = false;

saveBooks(updatedBooks);


// SAVE ISSUED BOOK
const issued = JSON.parse(localStorage.getItem("issuedBooks")) || [];

issued.push({
name:selected.name,
author:selected.author,
serial:selected.serial,
issueDate,
returnDate
});

localStorage.setItem("issuedBooks",JSON.stringify(issued));

alert("Book Issued Successfully");

// RESET
setBook("");
setAuthor("");
setSerial("");

};

return(

<div className="form-container">

<h2>Issue Book</h2>

<label>Book Name</label>

<input
list="bookList"
placeholder="Search or Select Book"
value={book}
onChange={(e)=>handleBookChange(e.target.value)}
/>

<datalist id="bookList">
{books
.filter((b)=>b.available)
.map((b)=>(
<option key={b.id} value={b.name}/>
))}
</datalist>


<label>Author</label>

<input
value={author}
placeholder="Author"
readOnly
/>


<label>Serial Number</label>

<input
value={serial}
placeholder="Serial Number"
readOnly
/>


<label>Issue Date</label>

<input
type="date"
value={issueDate}
min={today}
onChange={(e)=>setIssueDate(e.target.value)}
/>


<label>Return Date</label>

<input
type="date"
value={returnDate}
min={issueDate}
onChange={(e)=>setReturnDate(e.target.value)}
/>


<button onClick={issueBook}>
Issue Book
</button>

</div>

)

}

export default IssueBook;