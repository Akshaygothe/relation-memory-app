import { openDatabase } from './index';

export const initDatabase = async () => {
  const db = await openDatabase();

  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS persons (
      id TEXT PRIMARY KEY NOT NULL,
      nickname TEXT NOT NULL,
      name TEXT,
      created_at INTEGER NOT NULL
    );
  `);

  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS interactions (
      id TEXT PRIMARY KEY NOT NULL,
      person_id TEXT NOT NULL,
      note TEXT,
      intensity TEXT,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (person_id) REFERENCES persons(id)
    );
  `);
};
