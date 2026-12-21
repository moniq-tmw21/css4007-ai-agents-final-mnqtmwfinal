# Final Report

## Fork URL and Final Commit Hash

Repository: https://github.com/moniq-tmw21/css4007-ai-agents-final-mnqtmwfinal

Source code commit: ab709fed4481b86db3ae9d24c7c18cd7aa072946

The final submission commit hash will be submitted with the repository link.

## Demonstrated Level and Functionality

My final project is StudyBuddy — Your AI Study Partner. I selected Level D.

StudyBuddy helps students and independent learners study from their own notes. Users can paste study material into the application, and Gemini generates a summary, practice questions, and an answer key.

The app checks the input before sending it to Gemini. It also checks the structure of the generated study guide and displays an error message if something goes wrong.

## Setup and Execution

1. Install Node.js version 22 or newer.
2. Open the project folder in the terminal.
3. Run `npm.cmd ci` to install the dependencies.
4. Create a `.env` file using `.env.example` as a reference.
5. Set `LLM_API_KEY` to your private Gemini API key.
6. Set `LLM_MODEL` to an available Gemini model.
7. Run `node --env-file=.env src/app.mjs`.
8. Paste your study notes and type `END` on a new line.
9. Run `npm.cmd test` to run the repository tests.

The API key is stored locally in `.env` and is excluded from Git.

## Architecture and Decisions

The application follows this flow.

User Input → Input Validation → Prompt Construction → Gemini API → Output Validation → Study Guide

I used JavaScript and Node.js to build the application.

I chose a command line interface because it allows users to paste their notes directly and see the generated study guide in the terminal.

The main functions are

- `validateInput(text)` checks whether the user entered study material.
- `buildStudyPrompt(text)` prepares the instructions for Gemini.
- `generateStudyGuide(text)` sends the material to Gemini and checks the response.
- `validateStudyGuide(text, sourceMaterial)` checks the required sections, the number of questions, and the number of summary points.

## Evaluation Results and Limitations

All 19 repository tests passed, including 9 StudyBuddy tests.

I tested StudyBuddy with history, biology, programming, and computer science notes. The app generated summaries, practice questions, and answer keys.

During the final demo attempt, Gemini initially returned a 503 error. I changed the model setting and tried again. The next request successfully generated a summary, five practice questions, and an answer key.

The app checks the number of summary points against the number of non-empty lines in the notes. This helps detect some incomplete summaries.

One limitation is that the app cannot guarantee that every generated statement is correct. Practice questions may also leave out some concepts. Users should review the study guide before using it for studying.

The application also depends on the availability of the Gemini API.

## Tool Selection Evidence (C/A)

Not applicable — Level D.

## State, Multi-step Trace, and Guardrails (A)

Not applicable — Level D.

## Research Paper and Presentation (A)

Not applicable — Level D.

## AI Assistance Disclosure

I used AI assistance to help draft code, tests, and weekly reports and to troubleshoot errors during development.

I ran the application and tests on my computer, reviewed the results, and checked how the generated study guides matched my notes.
