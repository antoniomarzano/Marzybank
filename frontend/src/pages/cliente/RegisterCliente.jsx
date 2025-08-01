import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/images/marzybank_logo.png';
import { Link } from 'react-router-dom';

// Componente per la registrazione del cliente
const RegisterCliente = () => {
  useEffect(() => {
    document.title = 'Registrazione Cliente - MarzyBank';
    document.body.style.backgroundColor = '#add8e6';
  })

  // Hook per la navigazione
  const navigate = useNavigate();

  // Stato per i dati del nuovo cliente
  const [formData, setformData] = useState({
    nome: '',
    cognome: '',
    dataNascita: '',
    sesso: 'M',
    via: '',
    cap: '',
    comune: '',
    provincia: '',
    telefono: '',
    email: '',
    password: ''
  });

  // Calcolo del limite di eta per la data di nascita
  const oggi = new Date();
  const limite = new Date(oggi.getFullYear() - 18, oggi.getMonth(), oggi.getDate());

  // Pattern per la validazione dell'email
  const mailPattern = "[^@]+@[^@]+\\.[^@]+";

  // Stato per l'errore e il successo
  const [errore, setErrore] = useState('');
  const [successo, setSuccesso] = useState('');
  // Stato per l'accettazione dei termini e della privacy
  const [terminiAccettati, setTerminiAccettati] = useState(false);
  const [privacyAccettata, setPrivacyAccettata] = useState(false);
  // Parsing dell'indirizzo
  const indirizzo = `${formData.via}, ${formData.cap}, ${formData.comune}, ${formData.provincia}`;

  // Funzioni per il cambio di un campo
  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  // Funzione per l'invio del form
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Controlli se sono stati accettati i termini e la privacy
    if (!terminiAccettati || !privacyAccettata) {
      setErrore('Devi accettare i termini e la privacy');
      return;
    }
    setErrore('');
    setSuccesso('');

    try {
      // Invio dei dati al backend per la registrazione
      await axios.post('http://localhost:3001/api/auth/register', {
        nome: formData.nome,
        cognome: formData.cognome,
        dataNascita: formData.dataNascita,
        sesso: formData.sesso,
        indirizzo : indirizzo,
        telefono: formData.telefono,
        email: formData.email,
        password: formData.password
      });
      setSuccesso('Registrazione completata. Verrai reindirizzato al login...');
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      // Gestione degli errori
      setErrore(err.response?.data?.message || 'Errore durante la registrazione');
    }
  };

  return (
    <div className="container m-5 min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ maxWidth: '600px' }}>
        <img src={logo} alt="Logo" className="mb-4" />
        <h2 className="mb-4 text-center">Registrazione Cliente</h2>

        {errore && <div className="alert alert-danger">{errore}</div>}
        {successo && <div className="alert alert-success">{successo}</div>}

        {/* Form di registrazione */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Nome</label>
            <input 
              type="text" 
              name="nome" 
              className="form-control"
              minLength="2"
              pattern='^[A-Za-z\s]+$' 
              title='Il nome deve contenere solo lettere e spazi'
              value={formData.nome} 
              required 
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label>Cognome</label>
            <input 
              type="text" 
              name="cognome" 
              className="form-control" 
              minLength="2"
              pattern='^[A-Za-z\s]+$' 
              title='Il cognome deve contenere solo lettere e spazi'
              value={formData.cognome} 
              required 
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label>Data di nascita</label>
            <input 
              type="date" 
              name="dataNascita" 
              className="form-control" 
              min="1900-01-01"
              max={limite.toISOString().split('T')[0]}
              title='Minorenni non possono registrarsi'
              value={formData.dataNascita} 
              required 
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label>Sesso</label>
            <select 
              name="sesso" 
              className="form-control" 
              value={formData.sesso} 
              required 
              onChange={handleChange}>
              <option value="M">Maschio</option>
              <option value="F">Femmina</option>
            </select>
          </div>
          <div className="mb-3">
            <label>Indirizzo</label>
            <div className="row mt-2">
              <div className="col-md-6 mr-2">
                <label>Via</label>
                <input 
                  type="text" 
                  name="via"
                  className="form-control" 
                  value={formData.via} 
                  required 
                  onChange={handleChange} />
              </div>
              <div className='col-md-6'>
                <label>CAP</label>
                <input 
                  type="text" 
                  name="cap" 
                  className="form-control" 
                  maxLength="5"
                  pattern="[0-9]{5}"
                  title="Inserisci un CAP valido con 5 cifre"
                  value={formData.cap} 
                  required 
                  onChange={handleChange} />
              </div>
            </div>
            <div className="row mt-2">
              <div className="col-md-6 mr-2">
                <label>Comune</label>
                <input 
                  type="text" 
                  name="comune" 
                  className="form-control"
                  minLength="2"
                  pattern='^[A-Za-z\s]+$' 
                  title='Il comune deve contenere solo lettere e spazi'
                  value={formData.comune} 
                  required 
                  onChange={handleChange} />
              </div>
              <div className='col-md-6'>
                <label>Provincia</label>
                <input 
                  type="text" 
                  name="provincia" 
                  className="form-control" 
                  maxLength="2"
                  pattern="[A-Z]{2}"
                  title="Inserisci una provincia valida con 2 lettere maiuscole"
                  value={formData.provincia} 
                  required 
                  onChange={handleChange} />
              </div>
            </div>
          </div>
          <div className="mb-3">
            <label>Telefono</label>
            <input 
              type="tel" 
              name="telefono" 
              className="form-control"
              maxLength="10"
              pattern="[0-9]{10}"
              title="Inserisci un numero di telefono valido con 10 cifre"
              value={formData.telefono}
              required 
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label>Email</label>
            <input 
              type="email" 
              name="email" 
              className="form-control" 
              pattern= {mailPattern}
              title="Inserisci un indirizzo email valido (es. email@example.com)"
              value={formData.email}
              required 
              onChange={handleChange}
              />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input 
              type="password"
              name="password" 
              className="form-control" 
              pattern="^(?=.*[A-Z])(?=.*\d).{7,}$"
              title="La password deve contenere almeno una lettera maiuscola, un numero e almeno 7 caratteri"
              value={formData.password}
              required 
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <input 
              type="checkbox" 
              name="termini" 
              className="form-check-input" 
              checked={terminiAccettati} 
              onChange={(e) => setTerminiAccettati(e.target.checked)} />
            <label className="form-check-label ms-2">Accetto i termini e le condizioni</label>            
          </div>
          <div className="mb-3">
            <input 
              type='checkbox' 
              name="privacy" 
              className="form-check-input" 
              checked={privacyAccettata} 
              onChange={(e) => setPrivacyAccettata(e.target.checked)} />
            <label className="form-check-label ms-2">Accetto la privacy policy</label>
          </div>
          {/* Bottone per la registrazione */}
          <button type="submit" className="btn btn-success w-100">Registrati</button>
          {/* Link per l'accesso sei già registrato */}
          <div className="mt-3 text-center">
            <span>Sei già registrato? </span>
            <Link to="/">Accedi</Link>
          </div>
        </form>
      </div>
    </div>  
  );
};

export default RegisterCliente;
