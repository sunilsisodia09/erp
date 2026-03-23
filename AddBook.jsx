import { useState } from "react";
import "../../styles/forms.css";
import { addBook } from "../../data/bookService";

function AddBook() {

  const [type,setType] = useState("Book");
  const [name,setName] = useState("");
  const [author,setAuthor] = useState("");
  const [serial,setSerial] = useState("");
  const [volume,setVolume] = useState("");

  const handleSubmit = () => {

    if(!name || !author || !serial || !volume){
      alert("All fields required");
      return;
    }

    const newBook = {
      id: Date.now(),
      type,
      name,
      author,
      serial,
      volume,
      available: true
    };

    addBook(newBook);

    alert("Book Added Successfully");

    setName("");
    setAuthor("");
    setSerial("");
    setVolume("");
  };

  return(
    <div className="form-container">
      <h2>Add Book</h2>

      <label>Type</label>
      <select value={type} onChange={(e)=>setType(e.target.value)}>
        <option>Book</option>
        <option>Movie</option>
      </select>

      <label>Book Name</label>
      <input
        placeholder="Enter Book Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <label>Author</label>
      <input
        placeholder="Author Name"
        value={author}
        onChange={(e)=>setAuthor(e.target.value)}
      />

      <label>Serial Number</label>
      <input
        placeholder="Serial Number"
        value={serial}
        onChange={(e)=>setSerial(e.target.value)}
      />

      {/* ✅ Volume Field */}
      <label>Volume</label>
      <input
        placeholder="Enter Volume (e.g., Vol 1)"
        value={volume}
        onChange={(e)=>setVolume(e.target.value)}
      />

      <button onClick={handleSubmit}>Add Book</button>
    </div>
  );
}

export default AddBook;