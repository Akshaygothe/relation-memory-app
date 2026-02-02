import { openDatabase } from './index';
import { Person } from '../models/Person';

export const addPerson = async (person: Person) => {
  const db = await openDatabase();

  await db.executeSql(
    `INSERT INTO persons (id, nickname, name, created_at)
     VALUES (?, ?, ?, ?)`,
    [person.id, person.nickname, person.name ?? null, person.createdAt],
  );
};

export const getAllPersons = async (): Promise<Person[]> => {
  const db = await openDatabase();

  const result = await db.executeSql(`
    SELECT
      p.id,
      p.nickname,
      p.name,
      p.created_at,
      MAX(i.created_at) AS lastInteractionAt
    FROM persons p
    LEFT JOIN interactions i
      ON i.person_id = p.id
    GROUP BY p.id
    ORDER BY
      COALESCE(lastInteractionAt, p.created_at) DESC
  `);

  const rows = result[0].rows;
  const persons: Person[] = [];

  for (let i = 0; i < rows.length; i++) {
    const row = rows.item(i);

    persons.push({
      id: row.id,
      nickname: row.nickname,
      name: row.name ?? undefined,
      createdAt: row.created_at,
      lastInteractionAt: row.lastInteractionAt ?? undefined,
    });
  }

  return persons;
};
