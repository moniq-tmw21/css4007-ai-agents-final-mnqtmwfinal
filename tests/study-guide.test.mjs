import assert from "node:assert/strict";
import test from "node:test";

import {
  buildStudyPrompt,
  validateInput,
  validateStudyGuide,
} from "../src/study-guide.mjs";

const completeGuide = `### Summary
- Plants make food through photosynthesis.

### Practice Questions
1. What process do plants use to make food?
2. What does sunlight help plants produce?
3. What gas do plants release?

### Answer Key
1. Photosynthesis.
2. Glucose.
3. Oxygen.`;

test("accepts and trims study material", () => {
  const result = validateInput("  Biology notes  ");

  assert.equal(result, "Biology notes");
});

test("rejects empty study material", () => {
  assert.throws(
    () => validateInput("   "),
    /study material/i
  );
});

test("includes the study material in the AI prompt", () => {
  const studyMaterial = "Plants use sunlight to make food.";
  const prompt = buildStudyPrompt(studyMaterial);

  assert.ok(JSON.stringify(prompt).includes(studyMaterial));
});

test("accepts a complete study guide", () => {
  assert.doesNotThrow(() => validateStudyGuide(completeGuide));
});

test("rejects an empty AI response", () => {
  assert.throws(
    () => validateStudyGuide(""),
    /summary|response|empty/i
  );
});

test("rejects a response with fewer than three questions", () => {
  const guideWithTwoQuestions = `### Summary
- Plants make food through photosynthesis.

### Practice Questions
1. What process do plants use to make food?
2. What gas do plants release?

### Answer Key
1. Photosynthesis.
2. Oxygen.`;

  assert.throws(
    () => validateStudyGuide(guideWithTwoQuestions),
    /3|three/i
  );
});

test("rejects a response without a summary", () => {
  const guideWithoutSummary = `### Practice Questions
1. What process do plants use to make food?
2. What does sunlight help plants produce?
3. What gas do plants release?

### Answer Key
1. Photosynthesis.
2. Glucose.
3. Oxygen.`;

  assert.throws(
    () => validateStudyGuide(guideWithoutSummary),
    /summary/i
  );
});

test("rejects a response without an answer key", () => {
  const guideWithoutAnswers = `### Summary
- Plants make food through photosynthesis.

### Practice Questions
1. What process do plants use to make food?
2. What does sunlight help plants produce?
3. What gas do plants release?`;

  assert.throws(
    () => validateStudyGuide(guideWithoutAnswers),
    /answer/i
  );
});

test("rejects a guide with too few summary points for the notes", () => {
  const sourceMaterial = `The water cycle moves water around Earth.
The Sun heats water and causes evaporation.
Water vapor cools and forms clouds.
Clouds release water as precipitation.
Water collects in oceans, lakes, and rivers.`;

  const incompleteGuide = `### Summary
- The water cycle moves water around Earth.
- The Sun causes evaporation.
- Water returns as precipitation.
- Water collects in bodies of water.

### Practice Questions
1. What does the water cycle describe?
2. What causes evaporation?
3. How does water return to Earth?

### Answer Key
1. How water moves around Earth.
2. The Sun heating water.
3. As precipitation.`;

  assert.throws(
    () => validateStudyGuide(incompleteGuide, sourceMaterial),
    /at least 5 bullet points/
  );
});