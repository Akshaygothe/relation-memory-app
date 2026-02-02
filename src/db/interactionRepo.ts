import { Interaction, InteractionIntensity } from '../models/Interaction';
import { openDatabase } from './index';

const getStartOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export const getInteractionsByPerson = async (
  personId: string,
): Promise<Interaction[]> => {
  const db = await openDatabase();

  const result = await db.executeSql(
    `
    SELECT
      id,
      person_id,
      note,
      intensity,
      created_at
    FROM interactions
    WHERE person_id = ?
    ORDER BY created_at DESC
    `,
    [personId],
  );

  const rows = result[0].rows;
  const interactions: Interaction[] = [];

  for (let i = 0; i < rows.length; i++) {
    const row = rows.item(i);

    interactions.push({
      id: row.id,
      personId: row.person_id,
      note: row.note ?? '',
      intensity: row.intensity ?? 'medium',
      createdAt: row.created_at,
    });
  }

  return interactions;
};

export const createInteraction = async (interaction: Interaction) => {
  const db = await openDatabase();

  await db.executeSql(
    `
    INSERT INTO interactions (id, person_id, note, intensity, created_at)
    VALUES (?, ?, ?, ?, ?)
    `,
    [
      interaction.id,
      interaction.personId,
      interaction.note,
      interaction.intensity,
      interaction.createdAt,
    ],
  );
};

/**
 * Update existing interaction
 */
export const updateInteraction = async (
  id: string,
  note: string,
  intensity: InteractionIntensity,
) => {
  const db = await openDatabase();

  await db.executeSql(
    `
    UPDATE interactions
    SET note = ?, intensity = ?
    WHERE id = ?
    `,
    [note, intensity, id],
  );
};

/**
 * Get today's interaction for a person (if exists)
 */
export const getTodayInteraction = async (
  personId: string,
): Promise<Interaction | null> => {
  const db = await openDatabase();

  const startOfToday = getStartOfToday();

  const result = await db.executeSql(
    `
    SELECT *
    FROM interactions
    WHERE person_id = ?
      AND created_at >= ?
    LIMIT 1
    `,
    [personId, startOfToday],
  );

  const rows = result[0].rows;

  if (rows.length === 0) return null;

  const row = rows.item(0);

  return {
    id: row.id,
    personId: row.person_id,
    note: row.note ?? '',
    intensity: row.intensity ?? 'medium',
    createdAt: row.created_at,
  };
};

export const getInteractionById = async (
  id: string,
): Promise<Interaction | null> => {
  const db = await openDatabase();

  const result = await db.executeSql(
    `SELECT * FROM interactions WHERE id = ? LIMIT 1`,
    [id],
  );

  const rows = result[0].rows;
  if (rows.length === 0) return null;

  const row = rows.item(0);

  return {
    id: row.id,
    personId: row.person_id,
    note: row.note ?? '',
    intensity: row.intensity ?? 'medium',
    createdAt: row.created_at,
  };
};
