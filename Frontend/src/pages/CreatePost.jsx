import { useState, useEffect } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function CreatePost() {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        title: "",
        content: "",
    });
    const [image, setImage] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };  

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        if (!token) {
            alert("You must be logged in to create a post.");
            return;
        };

        const data = new FormData();
        data.append("title", formData.title);
        data.append("content", formData.content);
        if (image) {
            data.append("image", image);
        }
        await API.post("/posts", data, {
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });
        navigate("/");
    };

    return (
        <>
            
            <h1>Create Post</h1>
            <form onSubmit={handleSubmit}>
                
                    <input placeholder="Title"
                name="title"
                onChange={(e) => setFormData({
                    ...formData, title: e.target.value,})} />      

                    <input placeholder="Content"
                name="content"
                onChange={(e) => setFormData({
                    ...formData,
                    content: e.target.value,})} />
                    <input type="file" onChange={handleImageChange} />
                    <button type="submit">Create</button>
            </form>
        </>
    );
}

export default CreatePost;