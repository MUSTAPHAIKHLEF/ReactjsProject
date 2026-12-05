
const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'my-app'
});

// Connexion MySQL
db.connect((err) => {
    if (err) {
        console.log('Erreur MySQL :', err);
    } else {
        console.log('MySQL connecté !');
    }
});


// Récupérer tous les employés
app.get('/api/personnels', (req, res) => {
    const sql = `
        SELECT
            id,
            nom AS name,
            prenom,
            cine AS cnie,
            ddp,
            situation_famille AS sf,
            sexe
        FROM donnees_personels
        ORDER BY id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Erreur de lecture" });
        }
        res.json(results);
    });
});

// Ajouter un employé
app.post('/api/personnels', (req, res) => {
    const { name, prenom, cnie, ddp, sf, sexe } = req.body;

    if (!name || !prenom || !cnie || !ddp || !sf || !sexe) {
        return res.status(400).json({
            message: "Tous les champs sont obligatoires"
        });
    }

    const sql = `
        INSERT INTO donnees_personels
        (nom, prenom, cine, ddp, situation_famille, sexe)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, prenom, cnie, ddp, sf, sexe], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Erreur lors de l'enregistrement"
            });
        }

        res.status(201).json({
            id: result.insertId,
            name,
            prenom,
            cnie,
            ddp,
            sf,
            sexe
        });
    });
});

// Supprimer un employé
app.delete('/api/personnels/:id', (req, res) => {
    const sql = 'DELETE FROM donnees_personels WHERE id = ?';

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Erreur de suppression" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Employé introuvable" });
        }

        res.json({ message: "Employé supprimé avec succès" });
    });
});

app.use(express.json());
app.use(cors());


// // ROUTE REGISTER
// app.post('/my-app', (req, res) => {
//     const { name, password } = req.body;
//     console.log('Données reçues pour inscription :', req.body);
//     if (!name || !password) {
//         return res.status(400).json({
//             message: 'Name et password sont obligatoires'
//         });
//     }

//     const sql = 'INSERT INTO login (name, password) VALUES (?, ?)';

//     db.query(sql, [name, password], (err, result) => {
//         if (err) {
//             console.log('Erreur SQL :', err);

//             return res.status(500).json({
//                 message: 'Erreur lors de l\'enregistrement'
//             });
//         }

//         res.status(201).json({
//             message: 'Inscription réussie !',
//             id: result.insertId
//         });
//     });
// });

// // ROUTE LOGIN
// app.post('/login', (req, res) => {
//     const { name, password } = req.body;

//     console.log('Données reçues pour login :', req.body);

//     if (!name || !password) {
//         return res.status(400).json({
//             message: 'Name et password sont obligatoires'
//         });
//     }

//     const sql = 'SELECT * FROM login WHERE name = ? AND password = ?';

//     db.query(sql, [name, password], (err, result) => {
//         if (err) {
//             console.log('Erreur SQL :', err);

//             return res.status(500).json({
//                 message: 'Erreur lors de la connexion'
//             });
//         }

//         if (result.length === 0) {
//             return res.status(401).json({
//                 message: 'Nom ou mot de passe incorrect'
//             });
//         }

//         res.status(200).json({
//             message: 'Connexion réussie !',
//             user: {
//                 id: result[0].id,
//                 name: result[0].name
//             }
//         });
//     });
// });


// Démarrage serveur
app.listen(8081, () => {
    console.log('Serveur démarré sur le port 8081');
});

