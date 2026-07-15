export default function NoteCard({note,deleteNote}){

    return(

        <div className="card">

            <h3>{note.title}</h3>

            <h4>{note.subject}</h4>

            <p>{note.content}</p>

            <button
            onClick={()=>deleteNote(note._id)}
            >
                Delete
            </button>

        </div>

    )
    

}
{
<button onClick={() => summarize(note._id)}>
    ✨ Summarize
</button>


}
