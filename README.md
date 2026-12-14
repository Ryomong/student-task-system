# Student Task Management System

A small web application that lets a student record, track and update coursework tasks.
Built with plain HTML, CSS and JavaScript, served by Node.js and Express, and deployed to
Microsoft Azure App Service through a GitHub Actions CI/CD pipeline.

- **Live application:** https://ryostudenttask-fpeue5f4f8a8fkc2.malaysiawest-01.azurewebsites.net
- **Repository:** https://github.com/Ryomong/student-task-system

## Features

- Add a task with title, course, due date and priority
- View all tasks with status filters (all, to do, in progress, completed)
- Update a task by editing it or advancing its status
- Delete a task
- Summary counters for total, to do, in progress, completed and overdue tasks
- Tasks are stored in the browser with `localStorage` (no database required)

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | The web application interface (HTML, CSS and JavaScript) |
| `server.js` | Express server that serves the page and the `/api/health` endpoint |
| `package.json` | Dependencies and the `start`, `build` and `test` scripts |
| `test/app.test.js` | Automated tests run by Node's built-in test runner |
| `.github/workflows/ci.yml` | GitHub Actions CI/CD workflow |

## Run locally

```bash
npm install
npm start        # http://localhost:3000
npm run build    # syntax check
npm test         # automated tests
```

## CI/CD pipeline

Every push to `main` runs the `CI/CD` workflow in `.github/workflows/ci.yml`:

1. **build-and-test** — checks out the code, installs Node 22 and the dependencies,
   runs the syntax check (`npm run build`), runs the automated tests (`npm test`) and
   uploads the application package as a build artifact.
2. **deploy** — runs only after `build-and-test` succeeds, downloads the artifact and
   deploys it to Azure App Service with `azure/webapps-deploy`, authenticating with the
   publish profile stored in the `RYO_AZURE_APP` repository secret.
