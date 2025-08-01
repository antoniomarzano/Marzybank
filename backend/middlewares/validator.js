import {check, param, validationResult} from 'express-validator';

// Middleware per la validazione degli errori
const validateErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }
    next();
};

// nome obbligatorio con almeno 2 lettere,
// cognome obbligatorio con almeno 2 lettere,
// dataNascita obbligatoria non inferiore ai 18 anni,
// sesso obbligatorio (M o F)
// indirizzo obbligatorio (via (almeno 5 caratteri), cap (5 numeri), comune (lettere(almeno 2) e spazi), provincia(2 lettere maiuscole)), 
// telefono obbligatorio di 10 numeri, 
// email obbligatorio con un formato corretto, 
// password obbligatorio con almeno 7 caratteri di cui una maiuscola, una minuscola e un numero

const validateRegisterRules = [
    check('nome').matches(/^[a-zA-Z\s]{2,}$/).withMessage('Il nome deve contenere almeno 2 lettere'),
    check('cognome').matches(/^[a-zA-Z\s]{2,}$/).withMessage('Il cognome deve contenere almeno 2 lettere'),
    check('dataNascita').custom((value) => new Date(value) < new Date(Date.now() - 18 * 365 * 24 * 60 * 60 * 1000)).withMessage('Minore di 18 anni'),
    check('sesso').isIn(['M', 'F']).withMessage('Il sesso deve essere M o F'),
    check('indirizzo').matches(/^([a-zA-Z0-9\s]{5,}), ([0-9]{5}), ([a-zA-Z\s]{2,}), ([A-Z]{2})$/).withMessage('L\'indirizzo non è valido'),
    check('telefono').isInt().isLength({ min: 10, max: 10 }).withMessage('Il telefono deve contenere 10 numeri'),
    check('email').isEmail().withMessage('L\'email non è valida'),
    check('password').matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{7,}$/).withMessage('La password deve contenere almeno una maiuscola, una minuscola e un numero')
];

// id obbligatorio numerico, 
// nome opzionale con almeno 2 lettere,
// cognome opzionale con almeno 2 lettere,
// dataNascita opzionale non inferiore ai 18 anni,
// sesso opzionale (M o F),
// indirizzo opzionale (via (almeno 5 caratteri), cap (5 numeri), comune (lettere(almeno 2) e spazi), provincia(2 lettere maiuscole)), 
// telefono opzionale di 10 numeri

const validateModificaClienteRules = [
    param('id').isInt().withMessage('L\'id del cliente deve essere un numero'),
    check('nome').optional().matches(/^[a-zA-Z]{2,}$/).withMessage('Il nome deve contenere almeno 2 lettere'),
    check('cognome').optional().matches(/^[a-zA-Z]{2,}$/).withMessage('Il cognome deve contenere almeno 2 lettere'),
    check('dataNascita').optional().custom((value) => new Date(value) < new Date(Date.now() - 18 * 365 * 24 * 60 * 60 * 1000)).withMessage('Minore di 18 anni'),
    check('sesso').optional().isIn(['M', 'F']).withMessage('Il sesso deve essere M o F'),
    check('indirizzo').optional().matches(/^([a-zA-Z0-9\s]{5,}), ([0-9]{5}), ([a-zA-Z\s]{2,}), ([A-Z]{2})$/).withMessage('L\'indirizzo non è valido'),
    check('telefono').optional().isInt().isLength({ min: 10, max: 10 }).withMessage('Il telefono deve contenere 10 numeri')
]

// nome opzionale con almeno 2 lettere,
// cognome opzionale con almeno 2 lettere,
// dataNascita opzionale non inferiore ai 18 anni,
// sesso opzionale (M o F),
// indirizzo opzionale (via (almeno 5 caratteri), cap (5 numeri), comune (lettere(almeno 2) e spazi), provincia(2 lettere maiuscole)), 
// telefono opzionale di 10 numeri

const validateModificaProfiloRules = [
    check('nome').optional().matches(/^[a-zA-Z]{2,}$/).withMessage('Il nome deve contenere almeno 2 lettere'),
    check('cognome').optional().matches(/^[a-zA-Z]{2,}$/).withMessage('Il cognome deve contenere almeno 2 lettere'),
    check('dataNascita').optional().custom((value) => new Date(value) < new Date(Date.now() - 18 * 365 * 24 * 60 * 60 * 1000)).withMessage('Minore di 18 anni'),
    check('sesso').optional().isIn(['M', 'F']).withMessage('Il sesso deve essere M o F'),
    check('indirizzo').optional().matches(/^([a-zA-Z0-9\s]{5,}), ([0-9]{5}), ([a-zA-Z\s]{2,}), ([A-Z]{2})$/).withMessage('L\'indirizzo non è valido'),
    check('telefono').optional().isInt().isLength({ min: 10, max: 10 }).withMessage('Il telefono deve contenere 10 numeri')
]

// vecchiaPassword obbligatorio con almeno 7 caratteri di cui una maiuscola, una minuscola e un numero,
// nuovaPassword obbligatorio con almeno 7 caratteri di cui una maiuscola, una minuscola e un numero

const validateModificaPasswordRules = [
    check('vecchiaPassword').matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{7,}$/).withMessage('La password deve contenere almeno 7 caratteri di cui una maiuscola, una minuscola e un numero'),
    check('nuovaPassword').matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{7,}$/).withMessage('La password deve contenere almeno 7 caratteri di cui una maiuscola, una minuscola e un numero')
]

//contoId obbligatorio numerico,
//tipo obbligatorio (prelievo, pagamento elettronico, bonifico in uscita, bonifico in entrata),
//importo obbligatorio decimal con 2 cifre decimali,
//causale obbligatoria con almeno 2 caratteri,
//data obbligatoria impostata automaticamente al momento dell'inserimento,
//mittente opzionale con almeno 2 lettere,
//destinatario opzionale con almeno 2 lettere

const validateTransazioneAdminRules = [
    check('contoId').isInt().withMessage('L\'id del conto deve essere un numero'),
    check('tipo').isIn(['versamento', 'prelievo', 'pagamento elettronico', 'bonifico in uscita', 'bonifico in entrata']).withMessage('Il tipo di transazione non è valido'),
    check('importo').isDecimal( { decimalDigits: 2 }).withMessage('L\'importo deve essere un numero decimale con 2 cifre decimali'),
    check('causale').matches(/^[a-zA-Z0-9\s]{2,}$/).withMessage('La causale deve contenere almeno 2 caratteri'),
    check('mittente').optional({ nullable: true, checkFalsy: true }).matches(/^[a-zA-Z0-9\s]{2,}$/).withMessage('Il mittente deve contenere almeno 2 caratteri'),
    check('destinatario').optional({ nullable: true, checkFalsy: true }).matches(/^[a-zA-Z0-9\s]{2,}$/).withMessage('Il destinatario deve contenere almeno 2 caratteri')
]

// tipo obbligatorio (versamento, prelievo, pagamento elettronico, bonifico in uscita, bonifico in entrata),
// importo obbligatorio decimal con 2 cifre decimali,
// causale obbligatoria con almeno 2 caratteri
// data obbligatoria impostata automaticamente al momento dell'inserimento
// mittente opzionale con almeno 2 lettere,
// destinatario opzionale con almeno 2 lettere

const validateTransazioneClienteRules = [
    check('tipo').isIn(['versamento', 'prelievo', 'pagamento elettronico', 'bonifico in uscita', 'bonifico in entrata']).withMessage('Il tipo di transazione non è valido'),
    check('importo').isDecimal({ decimalDigits: 2 }).withMessage('L\'importo deve essere un numero decimale con 2 cifre decimali'),
    check('causale').matches(/^[a-zA-Z0-9\s]{2,}$/).withMessage('La causale deve contenere almeno 2 caratteri'),
    check('mittente').optional({nullable: true, checkFalsy: true}).matches(/^[a-zA-Z0-9\s]{2,}$/).withMessage('Il mittente deve contenere almeno 2 caratteri'),
    check('destinatario').optional({nullable: true, checkFalsy: true}).matches(/^[a-zA-Z0-9\s]{2,}$/).withMessage('Il destinatario deve contenere almeno 2 caratteri')
]

//id obbligatorio numerico,
//importo obbligatorio decimal con 2 cifre decimali,
//causale obbligatoria con almeno 2 caratteri,
//mittente opzionale con almeno 2 lettere,
//destinatario opzionale con almeno 2 lettere

const validateModificaTransazioneRules = [
    param('id').isInt().withMessage('L\'id della transazione deve essere un numero'),
    check('importo').optional().isDecimal( { decimalDigits: 2 }).withMessage('L\'importo deve essere un numero decimale con 2 cifre decimali'),
    check('causale').optional().matches(/^[a-zA-Z0-9\s]{2,}$/).withMessage('La causale deve contenere almeno 2 caratteri'),
    check('mittente').optional({ nullable: true, checkFalsy: true }).matches(/^[a-zA-Z0-9\s]{2,}$/).withMessage('Il mittente deve contenere almeno 2 caratteri'),
    check('destinatario').optional({ nullable: true, checkFalsy: true }).matches(/^[a-zA-Z0-9\s]{2,}$/).withMessage('Il destinatario deve contenere almeno 2 caratteri')
]

// email obbligatorio con un formato corretto,
// password obbligatorio con almeno 7 caratteri di cui una maiuscola, una minuscola e un numero
const validateLoginClienteRules = [
    check('email').isEmail().withMessage('L\'email non è valida'),
    check('password').matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{7,}$/).withMessage('La password deve essere lunga almeno 7 caratteri e contenere almeno una maiuscola, una minuscola e un numero')
];

// username obbligatorio,
// password obbligatorio con almeno 8 caratteri
const validateLoginAdminRules = [
    check('username').not().isEmpty().isLength({ min: 5 }).withMessage('L\'username è obbligatorio'),
    check('password').isLength({ min: 8 }).withMessage('La password deve contenere almeno 8 caratteri')
];

export const validateRegister = [...validateRegisterRules, validateErrors];
export const validateModificaCliente = [...validateModificaClienteRules, validateErrors];
export const validateModificaProfilo = [...validateModificaProfiloRules, validateErrors];
export const validateModificaPassword = [...validateModificaPasswordRules, validateErrors];
export const validateTransazioneAdmin = [...validateTransazioneAdminRules, validateErrors];
export const validateTransazioneCliente = [...validateTransazioneClienteRules, validateErrors];
export const validateModificaTransazione = [...validateModificaTransazioneRules, validateErrors];
export const validateLoginCliente = [...validateLoginClienteRules, validateErrors];
export const validateLoginAdmin = [...validateLoginAdminRules, validateErrors];

