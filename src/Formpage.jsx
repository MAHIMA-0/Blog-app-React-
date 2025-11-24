import {useState} from 'react';

function Formpage(){
    const[name,setName]=useState("");
    const[title,setTitle]=useState("");
    const[content,setContent]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        const newBlog={
            ID:Date.now(),
            Name:name,
            Title:title,
            Content:content,
            Read:false,
            Delete:false,
            };
        const oldBlogs=JSON.parse(localStorage.getItem("blogs")) || [];
        oldBlogs.push(newBlog);  
        localStorage.setItem("blogs",JSON.stringify(oldBlogs))  ;
        setName("");
        setTitle("");
        setContent("");
        alert(`SUCCESS`);
    }

    return(
        <>
        <h1>THIS IS THE FORM PAGE!!</h1>
        <form onSubmit = {handleSubmit}>
        Name:<input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
        Title:<input type="text" value={title} onChange={(e)=>setTitle(e.target.value)}/>
        Content:<input type="text" value={content} onChange={(e)=>setContent(e.target.value)}/>
        <button type="submit">Submit</button>
        </form>
        </>
    );
}
export default Formpage;