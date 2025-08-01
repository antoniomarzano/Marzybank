import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import NavbarAdmin from '../../components/NavbarAdmin';
import { getToken } from '../../services/authService';

// Componente per la creazione di un nuovo cliente per l'admin
const NuovoClienteAdmin = () => {
  // Stato per i dati del nuovo cliente
  const [formData, setFormData] = useState({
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
    password: '',
  });
  
  // Calcolo del limite di eta per la data di nascita
  const oggi = new Date();
  const limite = new Date(oggi.getFullYear() - 18, oggi.getMonth(), oggi.getDate());
  // Pattern per la validazione dell'email
  const mailPattern = "[^@]+@[^@]+\\.[^@]+";
  // Stato per l'errore e il successo
  const [errore, setErrore] = useState('');
  const [successo, setSuccesso] = useState('');
  // Parsing dell'indirizzo
  const indirizzo = `${formData.via}, ${formData.cap}, ${formData.comune}, ${formData.provincia}`;
  // Hook per la navigazione
  const navigate = useNavigate();

  // Headers per l'autenticazione
  const headers = {
    Authorization: `Bearer ${getToken()}`,
  };

  useEffect(() => {
    document.title = 'Nuovo Cliente - MarzyBank';
    document.body.style.backgroundColor = '#e4f08b';
  }, []);

  // Funzione per il cambio di un campo
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Funzione per la creazione del nuovo cliente
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrore('');
    try {
      // Invio dei dati al backend
      await axios.post('http://localhost:3001/api/admin/clienti', {
        nome: formData.nome,
        cognome: formData.cognome,
        dataNascita: formData.dataNascita,
        sesso: formData.sesso,
        indirizzo: indirizzo,
        telefono: formData.telefono,
        email: formData.email,
        password: formData.password
      }, { headers });
      setSuccesso('Cliente creato con successo');
      setTimeout(() => navigate('/admin/clienti'), 1000);
    } catch (err) {
      // Gestione degli errori
      setErrore(err.response?.data?.message || 'Errore nella creazione');
    }
  };

  return (
    <>
    {/* Navbar per l'admin*/}
      <NavbarAdmin />
      {/* Contenuto della pagina */}
      <div className="container mt-4">
        <h1 className="text-center fw-bold mb-4">Aggiungi Nuovo Cliente</h1>
        {/* Form per la creazione del nuovo cliente */}
        <div className='card p-4 shadow text-center mt-4 mb-4' style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="card-body">
          <h5 className="card-title fw-bold">Inserisci i dati del nuovo cliente</h5>
            {errore && <div className="alert alert-danger">{errore}</div>}
            {successo && <div className="alert alert-success">{successo}</div>}

            <form onSubmit={handleSubmit} className='mt-4'>
            <div className="mb-3">
                <label>Nome</label>
                <input
                  name="nome" 
                  type="text" 
                  className="form-control" 
                  minLength="2"
                  pattern='^[a-zA-Z\s]+$'
                  title="Il nome deve contenere solo lettere e spazi"
                  value={formData.nome} 
                  onChange={handleChange} 
                  required />
            </div>
            <div className="mb-3">
                <label>Cognome</label>
                <input 
                  name="cognome" 
                  type="text" 
                  className="form-control" 
                  minLength="2"
                  pattern='^[a-zA-Z\s]+$'
                  title="Il cognome deve contenere solo lettere e spazi"
                  value={formData.cognome} 
                  onChange={handleChange} 
                  required />
            </div>
            <div className="mb-3">
                <label>Data di nascita</label>
                <input 
                  name="dataNascita" 
                  type="date" 
                  className="form-control" 
                  min="1900-01-01"
                  max={limite.toISOString().split('T')[0]}
                  title='Minorenni non possono registrarsi'
                  value={formData.dataNascita} 
                  onChange={handleChange} 
                  required />
            </div>
            <div className="mb-3">
                <label>Sesso</label>
                <select 
                  name="sesso" 
                  className="form-select" 
                  value={formData.sesso} 
                  onChange={handleChange} 
                  required>
                <option value="M">M</option>
                <option value="F">F</option>
                </select>
            </div>

            <div className="mb-3">
                <label>Indirizzo</label>
                <div className="row mt-2">
                <div className="col-md-8 mr-2">
                    <label>Via</label>
                    <input 
                      type="text" 
                      name="via" 
                      className="form-control" 
                      value={formData.via} 
                      onChange={handleChange}
                      required />
                </div>
                <div className='col-md-4'>
                    <label>CAP</label>
                    <input 
                      type="text" 
                      name="cap" 
                      className="form-control" 
                      title='Il CAP deve essere di 5 cifre'
                      maxLength="5"
                      pattern='[0-9]{5}' 
                      value={formData.cap} 
                      onChange={handleChange}
                      required />
                </div>
                </div>
                <div className="row mt-2">
                <div className="col-md-8 mr-2">
                    <label>Comune</label>
                    <input 
                      type="text" 
                      name="comune" 
                      className="form-control"
                      pattern='^[a-zA-Z\s]+$'
                      title='Il comune deve contenere solo lettere e spazi'
                      value={formData.comune} 
                      onChange={handleChange}
                      required />
                </div>
                <div className='col-md-4'>
                    <label>Provincia</label>
                    <input 
                      type="text" 
                      name="provincia" 
                      className="form-control" 
                      maxLength="2" 
                      pattern='[A-Z]{2}' 
                      title='La provincia deve essere di 2 lettere maiuscole' 
                      value={formData.provincia} 
                      onChange={handleChange}
                      required />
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
                  pattern='[0-9]{10}' 
                  title='Il telefono deve essere di 10 cifre' 
                  value={formData.telefono} 
                  onChange={handleChange} 
                  required />
            </div>
            <div className="mb-3">
                <label>Email</label>
                <input 
                  name="email" 
                  type="email" 
                  className="form-control" 
                  pattern= {mailPattern}
                  title='Inserisci un indirizzo email valido (es: emsil@example.com)'
                  value={formData.email} 
                  onChange={handleChange} 
                  required />
            </div>
            <div className="mb-3">
                <label>Password</label>
                <input 
                  name="password" 
                  type="password" 
                  className="form-control"
                  pattern='^(?=.*[A-Z])(?=.*\d).{7,}$' 
                  title='La password deve avere almeno 7 caratteri, almeno una lettera maiuscola e almeno un numero' 
                  value={formData.password} 
                  onChange={handleChange} 
                  required />
            </div>
            {/* Bottone di creazione del cliente e bottone di annullamento */}
            <button type="submit" className="btn btn-success">Crea Cliente</button>
            <button type="button" className="btn btn-danger ms-2" onClick={() => navigate('/admin/clienti')}>Annulla</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default NuovoClienteAdmin;