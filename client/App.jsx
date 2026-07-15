import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

const API = "http://localhost:5000/api/notes";

function App() {

  const [notes,setNotes] = useState([]);
  const [loading,setLoading] = useState(true);
  const [search,setSearch] = useState("");

  useEffect(()=>{
      fetchNotes();
  },[]);

  async function fetchNotes(){

      setLoading(true);

      const res = await fetch(API);
      const data = await res.json();

      setNotes(data);
      setLoading(false);
  }

  async function addNote(note){

      const res = await fetch(API,{
          method:"POST",
          headers:{
              "Content-Type":"application/json"
          },
          body:JSON.stringify(note)
      });

      const newNote = await res.json();

      setNotes([newNote,...notes]);
  }

  async function deleteNote(id){

      await fetch(`${API}/${id}`,{
          method:"DELETE"
      });

      setNotes(notes.filter(note=>note._id!==id));
  }

  const filtered = notes.filter(note=>

      note.title.toLowerCase().includes(search.toLowerCase()) ||

      note.subject.toLowerCase().includes(search.toLowerCase())

  );

  return(

      <div className="container">

          <h1>StudyMate Notes</h1>

          <SearchBar
              search={search}
              setSearch={setSearch}
          />

          <NoteForm
              addNote={addNote}
          />

          {loading && <p>Loading...</p>}

          {!loading && filtered.length===0 &&
          <p>No notes yet — add your first one!</p>}

          {filtered.map(note=>

              <NoteCard
                  key={note._id}
                  note={note}
                  deleteNote={deleteNote}
              />

          )}

      </div>

  );

  async function summarize(id){

    const res = await fetch(`${API}/${id}/summarize`,{
        method:"POST"
    });

    const data = await res.json();

    fetchNotes();
}

}

const API="http://localhost:5000/api/notes";
export default App;