import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBooks, saveBooks } from "../../data/bookService";

function ReturnBook(){

const [serial,setSerial] = useState("");

const navigate = useNavigate();

const returnBook = () => {

const books = getBooks();

const book = books.find((b)=> b.serial === serial);

if(!book){

alert("Book not found");

return;

}

book.available = true;

saveBooks(books);

localStorage.setItem("returnDate",new Date());

navigate("/fine");

};

return(

<div className="form-container">

<h2>Return Book</h2>

<input
placeholder="Serial Number"
value={serial}
onChange={(e)=>setSerial(e.target.value)}
/>

<button onClick={returnBook}>
Confirm Return
</button>

</div>

)

}

export default ReturnBook;