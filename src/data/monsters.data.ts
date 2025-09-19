import { getConnection } from "../db/index.js";
import type { MonsterRow } from "../types/monsters.types.js";

// Pure data access - bara SQL queries
export const findAll = async (): Promise<MonsterRow[]> => {
  const db = await getConnection();
  const [rows] = await db.execute<MonsterRow[]>("SELECT * FROM monsters");
  return rows;
};
