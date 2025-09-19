import React, { useState } from 'react';
import { login } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await login({ identifier, password });
            const token = data.access_token;

            const payload = JSON.parse(atob(token.split('.')[1]));
            const username = payload.username;

            localStorage.setItem('token', data.access_token);
            localStorage.setItem('username', payload.username);
            window.dispatchEvent(new Event('storage'));
            navigate('/');
        } catch (err) {
            alert('Ошибка входа');
        }
    };

    return (
        <div className="auth-container">
            <h2>Войти</h2>
            <form onSubmit={handleSubmit} className="auth-form">
                <input
                    type="text"
                    placeholder="Логин или Email"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Войти</button>
                <p className="switch-link">
                    Нет аккаунта? <a href="/register">Зарегистрируйтесь</a>
                </p>
            </form>
        </div>
    );
}