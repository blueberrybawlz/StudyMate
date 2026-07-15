import { useState } from "react";

export default function NoteForm({addNote}){

    const [title,setTitle]=useState("");
    const [subject,setSubject]=useState("");
    const [content,setContent]=useState("");

    function submit(e){

        e.preventDefault();

        addNote({
            title,
            subject,
            content
        });

        setTitle("");
        setSubject("");
        setContent("");
    }

    return(

        <form onSubmit={submit}>

            <input
            placeholder="Title"
            value={title}
            onChange={e=>setTitle(e.target.value)}
            />

            <input
            placeholder="Subject"
            value={subject}
            onChange={e=>setSubject(e.target.value)}
            />

            <textarea
            placeholder="Content"
            value={content}
            onChange={e=>setContent(e.target.value)}
            />

            <button>Add Note</button>

        </form>

    )

}