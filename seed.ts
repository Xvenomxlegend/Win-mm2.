import { getDb } from "../api/queries/connection";
import { mm2Items } from "./schema";

async function seed() {
  const db = getDb();
  
  // Insert sample MM2 items
  await db.insert(mm2Items).values([
    { name: "Chroma Elderwood", image: "/weapons/chroma-godly.png", rarity: "chromatic", value: "18500", type: "knife" },
    { name: "Ancient Vampire", image: "/weapons/ancient-knife.png", rarity: "ancient", value: "6750", type: "knife" },
    { name: "Fire Blaster", image: "/weapons/fire-gun.png", rarity: "godly", value: "405", type: "gun" },
    { name: "Gold Digger", image: "/weapons/gold-knife.png", rarity: "legendary", value: "85", type: "knife" },
    { name: "Ice Shard", image: "/weapons/ice-knife.png", rarity: "rare", value: "95", type: "knife" },
    { name: "Vampire Fang", image: "/weapons/vampire-knife.png", rarity: "godly", value: "55", type: "knife" },
    { name: "Toxic Waste", image: "/weapons/toxic-knife.png", rarity: "legendary", value: "50", type: "knife" },
  ]);

  console.log("Seed completed successfully!");
}

seed().catch(console.error);
