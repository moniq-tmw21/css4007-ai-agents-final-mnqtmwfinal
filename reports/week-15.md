# Semester Week 15 Progress Report

## Completed Work

- Reviewed the existing StudyBuddy test suite.
- Added a new test to check that a study guide has enough summary points for the study material.
- Ran all nine tests and confirmed that they passed.

## Important Commits

- Add summary coverage test

## Current Functionality

StudyBuddy has nine automated tests covering input validation, prompt creation, and study guide responses. The tests check empty input, missing sections, too few questions, and summaries with too few points for the source material.

## Problems Encountered

The existing tests did not check whether the summary had enough points for the notes provided.

## Solutions

I added a test with five lines of study material and an incomplete summary containing only four points. The test confirms that StudyBuddy rejects the guide. All nine tests passed after the change.

## What I Learned

I learned how to add a test for a specific problem and use the full test suite to check that existing features still work.

## Next Week

I will try StudyBuddy with different study materials and review the generated study guides.
