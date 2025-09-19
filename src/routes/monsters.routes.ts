import express from "express";

import * as monsterService from "../services/monsters.service.js";
import type { MonsterDTO } from "../types/monsters.types.js";

const router = express.Router();

// GET /api/animals - Alla monster

router.get("/", async (req, res) => {
  try {
    const monsters: MonsterDTO[] = await monsterService.getAllMonsters();
    res.json(monsters);
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("Error fetching monsters: ", err.message);
      res.status(500).json({
        err: "Failed to fetch monsters",
        details: err.message,
      });
    } else {
      console.error("Unknown error: ", err);
      res.status(500).json({
        err: "Failed to fetch monsters",
        details: "Unknown error",
      });
    }
  }
});

export default router;
