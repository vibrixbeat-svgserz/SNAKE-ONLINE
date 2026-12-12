import Database from 'better-sqlite3';
import fs from 'node:fs'; import path from 'node:path';
fs.mkdirSync('data',{recursive:true});
export const db=new Database('data/snake.sqlite');
db.pragma('journal_mode = WAL');
db.exec(`
CREATE TABLE IF NOT EXISTS players(id TEXT PRIMARY KEY, username TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS inventory(id INTEGER PRIMARY KEY AUTOINCREMENT, player_id TEXT NOT NULL, skin_id TEXT NOT NULL, source TEXT NOT NULL, season_id TEXT, acquired_at TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(player_id,skin_id,season_id));
CREATE TABLE IF NOT EXISTS seasons(id TEXT PRIMARY KEY, starts_at TEXT NOT NULL, ends_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'active');
CREATE TABLE IF NOT EXISTS season_scores(season_id TEXT NOT NULL, player_id TEXT NOT NULL, score INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(season_id,player_id));
CREATE TABLE IF NOT EXISTS reward_claims(season_id TEXT NOT NULL, player_id TEXT NOT NULL, place INTEGER NOT NULL, skin_id TEXT NOT NULL, granted_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(season_id,player_id), UNIQUE(season_id,place));
CREATE TABLE IF NOT EXISTS stars_payments(telegram_charge_id TEXT PRIMARY KEY, player_id TEXT NOT NULL, skin_id TEXT NOT NULL, stars INTEGER NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS listings(id INTEGER PRIMARY KEY AUTOINCREMENT, seller_id TEXT NOT NULL, skin_id TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending_review', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
`);
