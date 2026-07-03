import { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";


function Home() {
    const [posts, setPosts] = useState([]);

    console.log("Home component rendered");

    useEffect(() => {
        console.log("Fetching posts...");

        API.get("/posts")
            .then((response) => {
                console.log("API response:", response.data);
                setPosts(response.data || []);
            })
            .catch((error) => {
                console.error("Error fetching posts:", error);
            });
    }, []); 

    return (
        <>
            
            <h1>All Blog Posts</h1>
            {posts.map((post) => (
                <div key={post._id} className="post">
                    <h2>{post.title}</h2>
                    <p>{post.content}</p>
                    <p>By {post.author?.username}</p>
                    <Link to={`/post/${post._id}`}>Read More</Link>  
                </div>
            ))} 
        </>
    );
}       

export default Home;
            











































