const express = require('express')

// Appel de la fonction express() pour creer une instance de notre application
//La variable app represente notre serveur web
const app = express()

//Indique sur quel port le serveur ecoute les requetes envoyees par les clients
const port = 3000

//Données : réalisateurs et films
const realisateurs = [
    { id: 1, nom: 'Christopher Nolan', pays: 'royaume-uni' },
    { id: 2, nom: 'Hayao Miyazaki', pays: 'japon' },
    { id: 3, nom: 'Jean-Pierre Jeunet', pays: 'france' },
    { id: 4, nom: 'Bong Joon-ho', pays: 'coree-du-sud' }
]

const films = [
    { id: 1, titre: 'Inception', annee: 2010, genre: 'science-fiction', duree: 148, realisateurId: 1 },
    { id: 2, titre: 'Interstellar', annee: 2014, genre: 'science-fiction', duree: 169, realisateurId: 1 },
    { id: 3, titre: 'The Dark Knight', annee: 2008, genre: 'action', duree: 152, realisateurId: 1 },
    { id: 4, titre: 'Le Voyage de Chihiro', annee: 2001, genre: 'animation', duree: 125, realisateurId: 2 },
    { id: 5, titre: 'Mon voisin Totoro', annee: 1988, genre: 'animation', duree: 86, realisateurId: 2 },
    { id: 6, titre: "Le Fabuleux Destin d'Amélie Poulain", annee: 2001, genre: 'comedie', duree: 122, realisateurId: 3 },
    { id: 7, titre: 'Parasite', annee: 2019, genre: 'thriller', duree: 132, realisateurId: 4 },
    { id: 8, titre: 'Le Château ambulant', annee: 2004, genre: 'animation', duree: 119, realisateurId: 2 }
]

// Definit la route GET '/' (message d'accueil)
app.get('/', (req, res) => {
    res.json({ message: "Bienvenue sur l'API Cinéma" })
})

//Renvoie la liste des films, filtrable par genre et par annee
app.get('/api/films', (req, res) => {
    const { genre, annee } = req.query
    let resultat = films

    if (genre !== undefined) {
        resultat = resultat.filter(film => film.genre === genre)
    }

    if (annee !== undefined) {
        const anneeNombre = Number(annee)
        if (Number.isNaN(anneeNombre)) {
            return res.status(400).json({ message: "L'année doit être un nombre" })
        }
        resultat = resultat.filter(film => film.annee === anneeNombre)
    }

    res.json(resultat)
})

//Statistiques et film au hasard (à placer AVANT /api/films/:id)
app.get('/api/films/nombre', (req, res) => {
    res.json({ total: films.length })
})

app.get('/api/films/aleatoire', (req, res) => {
    const index = Math.floor(Math.random() * films.length)
    res.json(films[index])
})

app.get('/api/films/plus-long', (req, res) => {
    const plusLong = films.reduce((max, film) => film.duree > max.duree ? film : max)
    res.json(plusLong)
})

//Renvoie un film à partir de l'id
app.get('/api/films/:id', (req, res) => {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" })
    }

    const film = films.find(film => film.id === id)
    if (!film) {
        return res.status(404).json({ message: 'Film introuvable' })
    }

    res.json(film)
})

//Routes des réalisateurs
app.get('/api/realisateurs', (req, res) => {
    res.json(realisateurs)
})

app.get('/api/realisateurs/:id', (req, res) => {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" })
    }

    const realisateur = realisateurs.find(r => r.id === id)
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' })
    }

    res.json(realisateur)
})

app.get('/api/realisateurs/:id/films', (req, res) => {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" })
    }

    const realisateur = realisateurs.find(r => r.id === id)
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' })
    }

    res.json(films.filter(film => film.realisateurId === id))
})

//Démarre le serveur
app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`)
    
})