const router = require("express").Router();

const Note = require("../models/Note");

const client = require("../openai");

router.get("/", async(req,res)=>{

    const notes = await Note.find().sort({createdAt:-1});

    res.json(notes);

});

router.post("/", async(req,res)=>{

    const {title,subject,content}=req.body;

    if(!title || !content){

        return res.status(400).json({

            error:"Title and content cannot be empty."

        });

    }

    const note = await Note.create({

        title,
        subject,
        content

    });

    res.status(201).json(note);

});

router.delete("/:id", async(req,res)=>{

    await Note.findByIdAndDelete(req.params.id);

    res.json({

        message:"Deleted"

    });

});

router.post("/:id/summarize", async (req, res) => {

    const note = await Note.findById(req.params.id);

    if (!note) {
        return res.status(404).json({ error: "Note not found" });
    }

    const response = await client.responses.create({
        model: "gpt-4.1-mini",
        input: `
Summarize this study note.

Return:
- Exactly 3 bullet points
- Then 1 quiz question

Note:
${note.content}
`
    });

    note.summary = response.output_text;
    await note.save();

    res.json({
        summary: note.summary
    });

});

module.exports = router;