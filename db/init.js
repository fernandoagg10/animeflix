import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'animeflix.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
  } else {
    console.log('Conectado ao banco de dados SQLite');
    initDatabase();
  }
});

function initDatabase() {
  db.serialize(() => {
    // Tabela de usuários
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) console.error('Erro ao criar tabela users:', err);
      else console.log('Tabela users criada/verificada');
    });

    // Tabela de animes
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
    `, (err) => {
      if (err) console.error('Erro ao criar tabela animes:', err);
      else console.log('Tabela animes criada/verificada');
    });

    // Tabela de favoritos
    db.run(`
      CREATE TABLE IF NOT EXISTS favorites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        anime_id INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (anime_id) REFERENCES animes(id)
      )
    `, (err) => {
      if (err) console.error('Erro ao criar tabela favorites:', err);
      else console.log('Tabela favorites criada/verificada');
    });

    // Inserir alguns animes de exemplo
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
        [anime.title, anime.description, anime.genre, anime.episodes, anime.rating, anime.cover_image, anime.video_url],
        (err) => {
          if (err) console.error(`Erro ao inserir ${anime.title}:`, err);
          else console.log(`${anime.title} inserido/verificado`);
        }
      );
    });
  });
}

export default db;
