import { useState, useEffect } from "react";
import { getBooks } from "../../data/bookService";
import "../../styles/searchBooks.css";

function SearchBooks(){

const [books,setBooks] = useState([]);
const [search,setSearch] = useState("");

useEffect(()=>{

const data = getBooks();
setBooks(data);

},[]);

const filteredBooks = books.filter((b)=>
b.name.toLowerCase().includes(search.toLowerCase()) ||
b.author.toLowerCase().includes(search.toLowerCase()) ||
b.serial.toString().includes(search)
);

return(

<div id="library-search-book-page">

<h2 className="search-title">Search Books</h2>

<input
type="text"
placeholder="Search by book name, author or serial..."
className="search-input"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<div className="table-wrapper">

<table className="search-table">

<thead>

<tr>
<th>Book</th>
<th>Author</th>
<th>Serial</th>
<th>Status</th>
</tr>

</thead>

<tbody>

{filteredBooks.length > 0 ? (

filteredBooks.map((b,index)=>(

<tr key={index}>

<td data-label="Book">{b.name}</td>
<td data-label="Author">{b.author}</td>
<td data-label="Serial">{b.serial}</td>

<td data-label="Status">
{b.available ? "Available" : "Issued"}
</td>

</tr>

))

) : (

<tr>
<td colSpan="4">No books found</td>
</tr>

)}

</tbody>

</table>

</div>

</div>

)

}

export default SearchBooks;