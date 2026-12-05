
import React, { useState } from 'react';
import './Login.css';
import { FaUser, FaLock } from 'react-icons/fa';
import Validation from './LoginValidation';
import Alert from '@mui/material/Alert';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {

    const [values, setValues] = useState({
        name: '',
        password: ''
    });

    const navigate = useNavigate();

    const [errors, setErrors] = useState({});

    const handleInput = (event) => {
        setValues(prev => ({
            ...prev,
            [event.target.name]: event.target.value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const validationErrors = Validation(values);
        setErrors(validationErrors);

        if (
            !validationErrors.name &&
            !validationErrors.password
        ) {
            axios.post('http://localhost:8081/login', values)
                .then(result => {
                    if (result.data.message === "Connexion réussie !") {
                        navigate('/dashboard');
                    }
                })
                .catch(err => {
                    console.log(err.response?.data || err);

                    setErrors({
                        server: err.response?.data?.message ||
                                'Invalid name or password'
                    });
                });
        }
    };

    return (
        <div className="form-box login">
            <form onSubmit={handleSubmit}>

                <h1>Login</h1>

                <div className="input-box">
                    <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Name"
                        value={values.name}
                        onChange={handleInput}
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
                        value={values.password}
                        onChange={handleInput}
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

                <div className="remember-forgot">
                    <label>
                        <input type="checkbox" />
                        Remember me
                    </label>

                    <a href="#">Forgot password?</a>
                </div>

                <button type="submit">
                    Login
                </button>

                <div className="register-link">
                    <p>
                        Don't have an account?
                        <Link to="/register">Register</Link>
                    </p>
                </div>

            </form>
        </div>
    );
};

export default Login;
