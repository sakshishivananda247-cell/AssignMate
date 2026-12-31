# AssignMate – Student Assignment Manager

## Project Description

AssignMate is a student assignment management application designed to help students organize their academic tasks and manage deadlines.

Students can add, view, edit, delete, and search assignments. They can also track assignment progress and identify overdue assignments through a dashboard.

## Problem Statement

Students often struggle to manage multiple assignments, remember submission deadlines, and track their pending work.

AssignMate provides a simple platform to organize assignments and monitor their completion status.

## Approach

AssignMate uses a simple web-based interface to help students manage their assignments. Students can add, view, edit, delete, and search assignments through the application.

HTML, CSS, and JavaScript are used for the frontend, while Node.js and Express.js handle backend operations. Assignment details are stored in an in-memory array.

## Features

1. Add new assignments.
2. View all assignments.
3. Edit existing assignments.
4. Delete assignments.
5. Search assignments by title or subject.
6. Set assignment deadlines.
7. Track assignment status:
   - Pending
   - In Progress
   - Completed
8. Identify overdue assignments.
9. Dashboard showing:
   - Total assignments
   - Pending assignments
   - Completed assignments
   - Overdue assignments

## Technologies Used

- HTML – Structure of the application.
- CSS – Styling and layout.
- JavaScript – Frontend functionality.
- Node.js – Backend runtime.
- Express.js – Backend server and API handling.

## Project Structure

```text
AssignMate/
│
├── .github/
│   └── workflows/
│       └── tests.yml
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── test/
│   └── server.test.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── screenshot.png
└── README.md
```

## Installation and Execution

1. Clone or download the project repository.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install the required dependencies:

```bash
npm install
```

5. Start the server:

```bash
node server.js
```

6. Open the browser and visit:

```text
http://localhost:3000
```

7. The AssignMate application will be displayed.

## Testing

AssignMate includes two automated tests:

1. Checks whether the homepage loads successfully.
2. Checks whether a new assignment can be added successfully.

Run the tests locally using:

```bash
npm test
```

These tests are important because they verify that the application homepage loads correctly and that the backend can successfully handle new assignment submissions. This helps identify problems in essential application functionality.

### GitHub Actions

GitHub Actions automatically runs the tests whenever code is pushed to the main branch or a pull request is created.

The workflow is configured in `.github/workflows/tests.yml`.

The latest workflow run completed successfully.

## Screenshots

![AssignMate Dashboard](screenshot.png)

## Live Demo

https://assignmate-amber.vercel.app/

## Demo Video

[Watch AssignMate Demo](https://drive.google.com/file/d/1ZfUNFqa-Etk1FaavMxLZ4F92iZ2XkIOt/view?usp=sharing)