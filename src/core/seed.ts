import { db } from "./db.js";
import { games, players } from "./schema.js";

async function seed() {
  console.log("Seeding database...");

  // Insert players
  await db.insert(players).values([
    { alias: "Dani", avatar: "https://dani.com" },
    { alias: "Maxi", avatar: "https://maxi.com" },
    { alias: "Lucas", avatar: "https://lucas.com" },
    { alias: "Milo", avatar: "https://milo.com" },
  ]);

  // Insert games
  await db.insert(games).values([
    {
      name: "Carcassonne",
      weight: 1.89,
      image: "https://boardgamegeek.com/image/6544250/carcassonne",
    },
    {
      name: "Catan",
      weight: 2.29,
      image: "https://boardgamegeek.com/image/2419375/catan",
    },
    {
      name: "Castles of Burgundy",
      weight: 2.98,
      image: "https://boardgamegeek.com/image/1176894/the-castles-of-burgundy",
    },
  ]);

  console.log("Seeding completed!");
}

seed().catch(console.error);
