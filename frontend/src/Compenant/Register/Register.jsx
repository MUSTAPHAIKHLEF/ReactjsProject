
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Register.css';
import { FaUser, FaLock } from 'react-icons/fa';
import Alert from '@mui/material/Alert';
import axios from 'axios';

function Register() {

    const [name, setName] = useState('');
    const [password, setPassword] = useState('');

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        const newErrors = {};

        if (!name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!password.trim()) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must contain at least 6 characters';
        }

        setErrors(newErrors);
        setSuccess('');

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        // Send data to backend
        axios.post('http://localhost:8081/my-app', {
            name,
            password
        })
        .then(result => {
            console.log(result);

            setSuccess('Registration successful!');
            setName('');
            setPassword('');
            setErrors({});
        })
        .catch(err => {
            console.log(err);
            setErrors({
                server: 'Registration failed. Please try again.'
            });
        });
    };

    return (
        <div className="form-box register">
            <form onSubmit={handleSubmit}>

                <h1>Registration</h1>

                <div className="input-box">
                    <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <FaUser className="icon" />

                    {errors.name && (
                        <Alert severity="error">
                            {errors.name}
                        </Alert>
                    )}
                </div>

                <div className="input-box">
                    <input
                        type="password"
                        name="password"
                        id="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <FaLock className="icon" />

                    {errors.password && (
                        <Alert severity="error">
                            {errors.password}
                        </Alert>
                    )}
                </div>

                {errors.server && (
                    <Alert severity="error">
                        {errors.server}
                    </Alert>
                )}

                {success && (
                    <Alert severity="success">
                        {success}
                    </Alert>
                )}

                <div className="remember-forgot">
                    <label>
                        <input type="checkbox" />
                        I agree to the terms & conditions
                    </label>
                </div>

                <button type="submit">
                    Register
                </button>

                <div className="register-link">
                    <p>
                        Already have an account?
                        <Link to="/">
                            Login
                        </Link>
                    </p>
                </div>

            </form>
        </div>
    );
}

export default Register;
