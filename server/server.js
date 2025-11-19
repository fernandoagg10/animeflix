import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

// Middleware
app.use(cors());
app.use(express.json());

// Conectar ao banco de dados
const dbPath = path.join(__dirname, '../db/animeflix.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
  } else {
    console.log('Servidor conectado ao banco de dados SQLite');
  }
});

// Inicializar banco de dados
function initDatabase() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS animes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        genre TEXT,
        episodes INTEGER,
        rating REAL,
        cover_image TEXT,
        video_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS favorites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        anime_id INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (anime_id) REFERENCES animes(id)
      )
    `);

    // Inserir animes de exemplo
    const animes = [
      {
        title: 'Attack on Titan',
        description: 'Uma história épica de humanidade contra titãs gigantes',
        genre: 'Ação, Fantasia',
        episodes: 139,
        rating: 9.1,
        cover_image: 'https://via.placeholder.com/300x400?text=Attack+on+Titan',
        video_url: 'https://example.com/aot-episode-1'
      },
      {
        title: 'Demon Slayer',
        description: 'Tanjiro busca vingar sua família contra os demônios',
        genre: 'Ação, Sobrenatural',
        episodes: 55,
        rating: 8.8,
        cover_image: 'https://via.placeholder.com/300x400?text=Demon+Slayer',
        video_url: 'https://example.com/demon-slayer-episode-1'
      },
      {
        title: 'Jujutsu Kaisen',
        description: 'Yuji Itadori se torna um recipiente de um poderoso espírito maligno',
        genre: 'Ação, Sobrenatural',
        episodes: 64,
        rating: 8.8,
        cover_image: 'https://via.placeholder.com/300x400?text=Jujutsu+Kaisen',
        video_url: 'https://example.com/jjk-episode-1'
      },
      {
        title: 'Naruto',
        description: 'A jornada de um jovem ninja em busca de reconhecimento',
        genre: 'Ação, Aventura',
        episodes: 720,
        rating: 8.3,
        cover_image: 'https://via.placeholder.com/300x400?text=Naruto',
        video_url: 'https://example.com/naruto-episode-1'
      },
      {
        title: 'One Piece',
        description: 'Luffy busca se tornar o Rei dos Piratas',
        genre: 'Ação, Aventura, Comédia',
        episodes: 1000,
        rating: 8.9,
        cover_image: 'https://via.placeholder.com/300x400?text=One+Piece',
        video_url: 'https://example.com/one-piece-episode-1'
      }
    ];

    animes.forEach((anime) => {
      db.run(
        `INSERT OR IGNORE INTO animes (title, description, genre, episodes, rating, cover_image, video_url)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [anime.title, anime.description, anime.genre, anime.episodes, anime.rating, anime.cover_image, anime.video_url]
      );
    });
  });
}

initDatabase();

// Middleware de autenticação
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.user = user;
    next();
  });
}

// Rotas de Autenticação
app.post('/api/auth/register', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  }

  const hashedPassword = bcryptjs.hashSync(password, 10);

  db.run(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, hashedPassword],
    function (err) {
      if (err) {
        return res.status(400).json({ error: 'Usuário ou email já existe' });
      }

      const token = jwt.sign({ id: this.lastID, username, email }, JWT_SECRET, { expiresIn: '7d' });
      res.json({ message: 'Usuário registrado com sucesso', token });
    }
  );
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email e senha são obrigatórios' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err || !user) {
      return res.status(401).json({ error: 'Email ou senha incorretos' });
    }

    const isPasswordValid = bcryptjs.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Email ou senha incorretos' });
    }

    const token = jwt.sign({ id: user.id, username: user.username, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ message: 'Login bem-sucedido', token, user: { id: user.id, username: user.username, email: user.email } });
  });
});

// Rotas de Animes
app.get('/api/animes', (req, res) => {
  db.all('SELECT * FROM animes', (err, animes) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao buscar animes' });
    }
    res.json(animes);
  });
});

app.get('/api/animes/:id', (req, res) => {
  const { id } = req.params;

  db.get('SELECT * FROM animes WHERE id = ?', [id], (err, anime) => {
    if (err || !anime) {
      return res.status(404).json({ error: 'Anime não encontrado' });
    }
    res.json(anime);
  });
});

// Rotas de Favoritos
app.get('/api/favorites', authenticateToken, (req, res) => {
  const userId = req.user.id;

  db.all(
    'SELECT a.* FROM animes a JOIN favorites f ON a.id = f.anime_id WHERE f.user_id = ?',
    [userId],
    (err, favorites) => {
      if (err) {
        return res.status(500).json({ error: 'Erro ao buscar favoritos' });
      }
      res.json(favorites);
    }
  );
});

app.post('/api/favorites/:animeId', authenticateToken, (req, res) => {
  const userId = req.user.id;
  const { animeId } = req.params;

  db.run(
    'INSERT OR IGNORE INTO favorites (user_id, anime_id) VALUES (?, ?)',
    [userId, animeId],
    (err) => {
      if (err) {
        return res.status(500).json({ error: 'Erro ao adicionar favorito' });
      }
      res.json({ message: 'Anime adicionado aos favoritos' });
    }
  );
});

app.delete('/api/favorites/:animeId', authenticateToken, (req, res) => {
  const userId = req.user.id;
  const { animeId } = req.params;

  db.run(
    'DELETE FROM favorites WHERE user_id = ? AND anime_id = ?',
    [userId, animeId],
    (err) => {
      if (err) {
        return res.status(500).json({ error: 'Erro ao remover favorito' });
      }
      res.json({ message: 'Anime removido dos favoritos' });
    }
  );
});

// Rota de teste
app.get('/api/health', (req, res) => {
  res.json({ status: 'Servidor AnimeFlix está rodando!' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor AnimeFlix rodando em http://localhost:${PORT}`);
});
