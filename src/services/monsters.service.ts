import * as monsterData from "../data/monsters.data.js";
import type { MonsterDTO, MonsterRow } from "../types/monsters.types.js";
const toDTO = (m: MonsterRow): MonsterDTO => {
  return {
    id: m.id,
    name: m.name,
    age: m.age,
    weapon: m.weapon,
    displayName: `${m.name} is ${m.age} years old${
      m.weapon ? ` and is wielding ${m.weapon} as main weapon` : ""
    }`,
  };
};

// Business logic och data transformation
export const getAllMonsters = async (): Promise<MonsterDTO[]> => {
  const rows: MonsterRow[] = await monsterData.findAll();

  // Lägg till displayName för presentation
  return rows.map(toDTO);
};
