# Agent Guide

This repository is designed to be agent-friendly. It includes configuration for reproducible environments and defined skills for common tasks.

## Environment

This project uses **Nix** to ensure a consistent development environment.

- **Flake**: `flake.nix` defines the dependencies (`nodejs`, `python3`).
- **Direnv**: `.envrc` automatically loads the environment when entering the directory.

To run the project:
1. Ensure `direnv allow` has been run.
2. Run `python3 -m http.server 8000` to serve the app.

## Project Structure

- `index.html`: Main entry point.
- `app.js`: Core logic for quiz rendering and interaction.
- `data/`: Contains quiz data.
  - `data/template/questions.js`: During the open-source transition, this is the single source of truth for questions.

## Skills

This repository includes skills to help agents perform complex tasks correctly.

- **add-question**: Guidelines and structure for adding new questions to `questions.js`.
