import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { login } from '../../services/authService';
import logo from '../../assets/images/marzybank_logo.png';

// Componente per la pagina di login del cliente
const LoginCliente = () => {
  useEffect(() => {
    document.title = 'Login Cliente - MarzyBank';
    document.body.style.backgroundColor = '#add8e6';
  })
  // Stato per l'email e la password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Stato per l'errore
  const [errore, setErrore] = useState('');
  // Pattern per la validazione dell'email
  const emailPattern = "[^@]+@[^@]+\\.[^@]+";
  // Hook per la navigazione
  const navigate = useNavigate();

  // Funzione per il login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrore('');

    try {
      // Richiesta al backend per ottenere token JWT
      const response = await axios.post('http://localhost:3001/api/auth/login', {
        email,
        password
      });

      // Estrazione del token e del ruolo
      const { token, role } = response.data;
      // Controllo del ruolo
      if (role !== 'cliente') {
        setErrore('Accesso non autorizzato per questo ruolo');
        return;
      }
      // Login del cliente
      login(token, role);
      navigate('/cliente/dashboard');
    } catch (err) {
      // Gestione degli errori
      setErrore(err.response?.data?.message || 'Errore durante il login');
    }
        
  };

  return (
    <div className="container m-5 min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ maxWidth: '400px', width: '100%'}}>
          <img src={logo} alt="Logo" className="mb-5"/>
          <h2 className="mb-4 text-center">Accedi al tuo account</h2>
          {errore && <div className="alert alert-danger">{errore}</div>}
          {/* Form di login */}
          <form onSubmit={handleSubmit}>
          <div className="mb-3">
              <label>Email</label>

                <input
                  type="email"
                  className='form-control'
                  pattern={emailPattern}
                  title='Inserisci un indirizzo email valido'
                  value={email}
                  required
                  onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="mb-3">
              <label>Password</label>
                <input
                  type="password"
                  className='form-control'
                  value={password}
                  pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{7,}$"
                  title='La password deve contenere almeno una maiuscola, una minuscola e un numero'
                  required
                  onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            {/* Bottone di login */}
            <button type="submit" className="btn btn-success w-100">Accedi</button>
          </form>
            {/* Link per la registrazione */}
          <div className="mt-3 text-center">
            <span>Non hai ancora un account? </span>
            <Link to="/register">Registrati</Link>
          </div>
        </div>
    </div> 
  );
};

export default LoginCliente;
