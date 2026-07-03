import {useState, useEffect} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';
import Navbar from '../components/Navbar';

function EditPost() {   
    const { id } = useParams();
    const [formData, setFormData] = useState({
        title: "",
        content: "",
    });
    const [image, setImage] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        API.get(`/posts/${id}`).then((response) => {
            setFormData({
                title: response.data.title,
                content: response.data.content,
            });
        }       );
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleImageChange = (e) => {        setImage(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        if (!token) {
            alert("You must be logged in to edit a post.");
            return;
        };

        const data = new FormData();
        data.append("title", formData.title);
        data.append("content", formData.content);   

        if (image) {
            data.append("image", image);
        }   
        await API.put(`/posts/${id}`, data, {
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

         navigate(`/posts/${id}`);
    };   

    return (
        <>
            
            <h1>Edit Post</h1>
            <form onSubmit={handleSubmit}>
                <input placeholder="Title"
                name="title"
                value={formData.title}
                onChange={handleChange} />
                <textarea placeholder="Content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange} />
                <input type="file" onChange={handleImageChange} />
                <button type="submit">Update Post</button>
            </form>
        </>
    );
}

export default EditPost;    