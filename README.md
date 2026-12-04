# CN5006 – Week 7 Lab: MongoDB CRUD Operations with Node.js & Mongoose

This repository contains the programmatic MongoDB CRUD implementation and portfolio extension task using Node.js and Mongoose.

## Project Structure
- `index.js` – Main application containing the `PersonSchema` (extended with `city`), tutorial CRUD functions (`insertOne`, `insertMany`, `findAll`, `findFemalesOver30`, `countDocuments`, `deleteManyPersons`, `updateManyPersons`), and portfolio city query functions (`insertRecordsWithCity`, `findByCity`).
- `package.json` – Project metadata and required dependencies (`mongoose`, `mongodb`).

## Setup & Execution
1. Install dependencies:
   ```bash
   npm install