import {useState,useEffect} from 'react';
function Blogs(){
    const[blogs,setBlogs]=useState([]);
    useEffect(()=>{
        const b=JSON.parse(localStorage.getItem("blogs")) || [];
        setBlogs(b);
    },[]);
    const handleRead=(ID)=>{
        const updatedBlogs=blogs.map((blog)=>(
            blog.ID===ID ? {...blog,Read:true}:blog       ))
            setBlogs(updatedBlogs);
            localStorage.setItem("blogs",JSON.stringify(updatedBlogs));
    };

    const handleUnread=(ID)=>{
        const updatedBlogs=blogs.map((blog)=>(
            blog.ID===ID ? {...blog,Read:false}:blog
        ))
        setBlogs(updatedBlogs);
        localStorage.setItem("blogs",JSON.stringify(updatedBlogs));

    };
    
    const handleDelete=(ID)=>{
        const updatedBlogs=blogs.filter((blog)=>blog.ID!==ID);
        setBlogs(updatedBlogs);
        localStorage.setItem("blogs",JSON.stringify(updatedBlogs));

    }

    return(
        <>
        <h1>THIS IS BLOGS PAGE!!!</h1>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Title</th>
                    <th>Content</th>
                </tr>
            </thead>
            <tbody>
                {blogs.map((blog)=>(
                    <tr key={blog.ID}>
                        <td>{blog.ID}</td>
                        <td>{blog.name}</td>
                        <td>{blog.title}</td>
                        <td>{blog.content}</td>
                        <td>{blog.Read ? (
                            <button onClick={()=>handleUnread(blog.ID)}>MARK AS UNREAD</button>
                        ) :(
                            <button onClick={()=>handleRead(blog.ID)}>MARK AS READ</button>
                        )}</td>
                        <td>
                            <button onClick={()=>handleDelete(blog.ID)}>DELETE</button>
                        </td>

                    </tr>
                ))}
            </tbody>
        </table>
        </>
    );
}
export default Blogs;