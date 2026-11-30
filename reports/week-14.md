# Semester Week 14 Progress Report

## Completed Work

- Improved the message shown when the user submits empty study material.
- Added a helpful message for errors that occur while creating a study guide.
- Tested the app with valid notes and confirmed that it generates a summary, practice questions, and answers.
- Tested the app without loading the `.env` file and confirmed that it explains when the API key is missing.

## Important Commits

- Improve StudyBuddy error messages

## Current Functionality

StudyBuddy accepts study notes and generates a summary, practice questions, and answers. It asks the user to enter study material if the input is empty. If the AI service cannot create a guide, the app shows a helpful message and the error details.

## Problems Encountered

The app needed to handle empty input and explain what went wrong when the AI service could not be used.

## Solutions

I added a check for empty study material before sending a request to the AI. I also improved the error message and tested the app without loading the API key.

## What I Learned

I learned how to check user input before calling an AI service and how to handle errors when the required API key is missing.

## Next Week

I will review the existing tests and check StudyBuddy with different study materials.
