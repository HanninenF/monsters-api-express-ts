// src/types/monsters.types.ts
import type { RowDataPacket } from "mysql2";

/** Rådata från databasen (SELECT) */
export type MonsterRow = RowDataPacket & {
  id: number;
  name: string;
  age: number;
  weapon: string | null; // kolumnen kan vara NULL i DB
};

/** Payload vid skapande (POST) */
export type NewMonster = {
  name: string;
  age: number;
  weapon?: string | null; // valfri i API:t
};

/** Payload vid uppdatering (PATCH) */
export type UpdateMonster = Partial<NewMonster>;

/** Det vi skickar ut från API:t (service lägger till displayName) */
export type MonsterDTO = {
  id: number;
  name: string;
  age: number;
  weapon: string | null;
  displayName: string;
};
