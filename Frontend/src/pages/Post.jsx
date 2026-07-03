import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../api";
import Navbar from "../components/Navbar";

function Post() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        API.get(`/posts/${id}`)
            .then(response => setPost(response.data))
            .catch(error => {
                console.error("Error fetching post:", error);
                navigate("/404");
            });
    }, [id, navigate]);

    const deletePost = () => {
     API.delete(`/posts/${id}`);
        navigate("/posts");
    };

    if (!post) {
        return <div>Loading...</div>;
    }   

    return (
        <div>
            
            <h1>{post.title}</h1>
            <p>{post.content}</p>
            <Link to={`/posts/${id}/edit`}>Edit</Link>
            <button onClick={deletePost}>Delete</button>     
        </div>
    );
}

export default Post;