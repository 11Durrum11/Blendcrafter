/**
 * Homebrew pack — D&D Wiki ("dandwiki") prestige classes.
 * Records carry ruleset "homebrew", a source naming the D&D Wiki
 * page, and sourceUrl = the exact page URL, following the
 * convention of the D&D Wiki classes pack (classes.ts).
 *
 * Gunslinger: added 2026-12-20 at Shaun's order — he named the
 * class from memory, the library held only the Iron Kingdoms feat
 * of the same name, and a four-place check (laptop, Dropbox,
 * Google Drive, internet) settled on the D&D Wiki page as the
 * class he meant. Built from the live page as it stands.
 * House conventions follow the earlier packs: progression rows
 * for levels 1–10, short own-words mechanical summaries, class
 * features modeled per the levelsNeeded pattern.
 */
import type { ClassLevelProgressionRow, FeatureDefinition, PrestigeClassDefinition } from "@/engine/types";

type F = FeatureDefinition & { levelsNeeded?: number };

const GUNSLINGER = "D&D Wiki — Gunslinger (3.5e Prestige Class)";
const GUNSLINGER_URL = "https://www.dandwiki.com/wiki/Gunslinger_(3.5e_Prestige_Class)";

function f(name: string, description: string, levelsNeeded?: number, category: FeatureDefinition["category"] = "special-quality"): F {
  return {
    key: name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    name,
    description,
    category,
    source: GUNSLINGER,
    sourceUrl: GUNSLINGER_URL,
    ...(levelsNeeded ? { levelsNeeded } : {}),
  };
}

function rows(bab: number[], fort: number[], ref: number[], will: number[]): ClassLevelProgressionRow[] {
  return bab.map((b, i) => ({ level: i + 1, bab: b, fort: fort[i], ref: ref[i], will: will[i] }));
}

const FULL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const GOOD = [2, 3, 3, 4, 4, 5, 5, 6, 6, 7]; // good save, 10 levels
const POOR = [0, 0, 1, 1, 1, 2, 2, 2, 3, 3]; // poor save, 10 levels

export const DANDWIKI_PRESTIGE_CLASSES: PrestigeClassDefinition[] = [
  {
    id: "gunslinger",
    name: "Gunslinger",
    ruleset: "homebrew",
    source: GUNSLINGER,
    sourceUrl: GUNSLINGER_URL,
    hitDie: "d8",
    skillPointsPerLevel: 4,
    babProgression: "full",
    goodSaves: ["ref"],
    progression: rows(FULL, POOR, GOOD, POOR),
    classSkills: [
      "Balance", "Bluff", "Escape Artist", "Jump", "Listen",
      "Perform", "Sense Motive", "Sleight of Hand", "Spot", "Tumble",
    ],
    prerequisites: [
      "Base Attack Bonus: +6",
      "Skills: Sleight of Hand 6 ranks",
      "Feats: Mobility, Point Blank Shot, Quick Draw",
      "Special: Weapon Proficiency: Pistols",
    ],
    features: [
      f("Gunslinger Basics", "A pistol specialist of the new firearms age, fighting with a pistol in each hand or drawing and firing faster than the eye can see. Weapon and armor proficiency: gunslingers gain proficiency with all types of firearms, and no proficiency with any armor.", undefined),
      f("Sneak Attack (Ex)", "Exactly as the rogue ability of the same name: +1d6 damage at 1st level, rising by +1d6 every other level (+2d6 at 3rd, +3d6 at 5th, +4d6 at 7th, +5d6 at 9th). If the gunslinger gets a sneak attack bonus from another source, the bonuses on damage stack.", 1, "special-attack"),
      f("Lucky Shot (Ex)", "At 1st level, the gunslinger fires with deadly precision against the unaware: a +4 bonus on all attack rolls against surprised opponents or those denied their Dexterity bonus.", 1),
      f("Fast Draw (Ex)", "At 1st level, the gunslinger can draw and holster his weapons as a swift action. He also gains a +2 bonus on all initiative rolls.", 1),
      f("Shot on the Run", "At 2nd level, the gunslinger gains Shot on the Run as a bonus feat.", 2, "feat"),
      f("Impromptu Sneak Attack (Ex)", "At 3rd level, once per day the gunslinger can declare one pistol attack he makes to be a sneak attack, as the rogue ability; the target loses any Dexterity bonus to AC, but only against that attack. The attack can be used against any target, but creatures that are not subject to critical hits take no extra damage (they still lose any Dexterity bonus to AC against the attack). Usable twice per day at 6th level and three times per day at 9th. The ability works through his own sneak attack damage — it does not grant sneak attacks with other weapons or a separate damage bonus on top of it.", 3, "special-attack"),
      f("Dual Wielding (Ex)", "At 4th level, the gunslinger is treated as having the Two-Weapon Fighting feat when shooting a pistol in each hand, and only if he is wearing no armor or light armor.", 4),
      f("Ranged Disarm (Ex)", "At 5th level, the gunslinger can use ranged weapons to disarm opponents.", 5),
      f("Load One-Handed (Ex)", "At 6th level, the gunslinger needs only one free hand to reload a pistol instead of two, so he can reload one pistol while firing another.", 6),
      f("Deft Dual Wielding (Ex)", "At 10th level, when fighting with a pistol in each hand, the gunslinger treats his off-hand pistol as a light weapon.", 10),
    ].map((x) => x as FeatureDefinition),
  },
];
