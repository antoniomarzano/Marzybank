import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

// Configurazione della chiave segreta
const SECRET_KEY = process.env.JWT_SECRET;

// Verifica che il token sia valido
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token non fornito' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    if (!decoded.id) {
      return res.status(401).json({ message: 'Token non valido' });
    }
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ message: 'Token non valido o scaduto' });
  }
};

// Verifica che l'utente sia un cliente
export const isCliente = (req, res, next) => {
  if (req.user.role !== 'cliente') {
    return res.status(403).json({ message: 'Accesso riservato ai clienti' });
  }
  next();
};

// Verifica che l'utente sia un admin
export const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Accesso riservato agli admin' });
  }
  next();
};
