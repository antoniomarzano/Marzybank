import { useEffect, useState } from 'react';
import axios from 'axios';
import { login } from '../../services/authService';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/images/marzybank_logo.png';

// Componente per il login dell'admin
const LoginAdmin = () => {
    useEffect(() => {
    document.title = 'Login Admin - MarzyBank';
    document.body.style.backgroundColor = '#e4f08b';
    })

    // Stato per l'username, la password
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    // Stato per l'errore
    const [errore, setErrore] = useState('');
    // Hook per la navigazione
    const navigate = useNavigate();

    // Funzione per il login
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Richiesta al backend per ottenere token JWT per l'accesso lato admin
            const response = await axios.post('http://localhost:3001/api/auth/admin/login', {
            username,
            password,
        });

        // Estrazione del token e del ruolo
        const { token, role } = response.data;

        // Controllo del ruolo
        if (role !== 'admin') {
            setErrore('Accesso non autorizzato per questo ruolo');
            return;
        }

        // Login dell'admin
        login(token, role);
        navigate('/admin/dashboard');
        } catch (err) {
        // Gestione degli errori
        setErrore(err.response?.data?.message || 'Errore durante il login');
        }
    };

return (
    <div className="container m-5 min-vh-100 d-flex justify-content-center align-items-center">
        <div className="card p-4 shadow" style={{ maxWidth: "400px", width: "100%" }}>
            <img src={logo} alt="Logo MarzyBank" className="mb-5" />
            <h2 className="text-center mb-4">Login Admin</h2>
            {errore && <div className="alert alert-danger">{errore}</div>}
            {/* Form di login */}
            <form onSubmit={handleLogin} >
                <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                    type="text"
                    className="form-control"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                </div>
                <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                </div>
                {/* Bottone di login */}
                <button type="submit" className="btn btn-success w-100">Accedi</button>
            </form>
        </div>
    </div>
  );
};

export default LoginAdmin;
