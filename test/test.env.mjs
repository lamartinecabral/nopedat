import fs from "node:fs";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

export const host = process.env.HOST === "remote" ? "remote" : "local";
export const docId = process.env.TEST_DOC_ID;

export const projectName = JSON.parse(
  fs.readFileSync("../.firebaserc", "utf-8"),
).projects.default;

if (!docId) throw new Error("TEST_DOC_ID undefined");
if (!projectName)
  throw new Error("You need to adjust project default in .firebaserc");
