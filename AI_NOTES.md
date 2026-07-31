# AI Usage Notes

## AI Tool Used

- ChatGPT (GPT-5.5)

## How AI Was Used

AI was used as a development assistant throughout the project. It helped with:

- Designing the initial Express project structure
- Suggesting REST API routes
- Organizing the project into controllers, services, middleware, and utilities
- Providing guidance for JSON file handling
- Suggesting validation logic
- Creating Jest and Supertest test cases
- Generating Swagger/OpenAPI documentation
- Reviewing code organization and improving readability
- Assisting with README documentation

## What I Implemented and Verified

I reviewed all AI-generated suggestions before adding them to the project.

I manually:

- Implemented the project structure
- Integrated all modules together
- Verified every API endpoint using Postman
- Added and tested validation logic
- Fixed compatibility issues (such as replacing the `uuid` package with Node.js `crypto.randomUUID()` for Jest compatibility)
- Executed and verified all automated Jest test cases
- Tested Swagger documentation manually

## Changes Made to AI Suggestions

Several AI-generated suggestions were modified before being used:

- Improved validation logic for request data.
- Refactored controllers to use centralized async error handling.
- Added a global error handler.
- Introduced a separate JSON file for testing.
- Improved middleware organization.
- Adjusted code based on test results and runtime behavior.

## AI Suggestions Not Used

Some AI suggestions were intentionally not implemented because they were outside the assignment scope:

- MongoDB integration
- Authentication (JWT)
- User accounts
- Pagination
- Search functionality
- Cloud deployment

These features were excluded to keep the implementation aligned with the assignment requirements.

## Validation Performed

Before submission, the following checks were completed:

- All required REST endpoints implemented.
- Manual API testing completed using Postman.
- Swagger documentation verified.
- Automated test suite executed successfully (12/12 tests passing).
- Project reviewed for folder structure and code organization.