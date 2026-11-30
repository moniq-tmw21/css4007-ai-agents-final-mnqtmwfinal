import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import { generateStudyGuide } from "./study-guide.mjs";

const terminal = createInterface({
  input: stdin,
  output: stdout,
  crlfDelay: Infinity,
});

async function main() {
  console.log("Paste your study material below.");
  console.log("When you're done, type END on a new line and press Enter.");

  const lines = [];

  try {
    for await (const line of terminal) {
      if (line.trim().toUpperCase() === "END") break;
      lines.push(line);
    }

    const studyMaterial = lines.join("\n").trim();

    if (!studyMaterial) {
      console.error(
        "\nPlease enter some study material before typing END."
      );
      return;
    }

    const studyGuide = await generateStudyGuide(studyMaterial);

    console.log("\n--- Your StudyBuddy Guide ---\n");
    console.log(studyGuide);
  } catch (error) {
    console.error(
      "\nStudyBuddy couldn't create your guide. Please try again in a moment."
    );

    if (error?.message) {
      console.error(`Details: ${error.message}`);
    }
  } finally {
    terminal.close();
  }
}

await main();