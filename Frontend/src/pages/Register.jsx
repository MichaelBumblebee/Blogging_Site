import {useState} from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';


function Register() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/auth/register', formData);
            navigate('/login');
        } catch (error) {
            console.error('Registration failed:', error);
        }};

    return (
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            <input placeholder='Username' id='username' name='username'
            onChange={handleChange} />
            <input placeholder='Email' id='email' name='email'
            onChange={handleChange} />
            <input placeholder='Password' type='password' id='password' name='password'
            onChange={handleChange} />
            <button type='submit'>Register</button>
        </form>
    );
}

export default Register;