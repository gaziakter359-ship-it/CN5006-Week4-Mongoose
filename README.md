# CN5006 Week 4 — MongoDB with Mongoose

This lab uses Node.js and Mongoose to create, read, update and delete documents in the `people` collection of a local MongoDB database named `Week8`. The portfolio activity adds a `city` field, saves three sample records and queries for people in London.

## Files

- [`index.js`](index.js) contains the seven lab operations, including inserts, queries, counting, deletion by age and salary updates. Its current entry point runs the salary update.
- [`portfolio.js`](portfolio.js) saves three sample people with city values and displays the London matches.

## Run locally

1. Start MongoDB on `127.0.0.1:27017` and open a terminal in the repository folder.
2. Install the dependencies with `npm ci`.
3. Run `node portfolio.js`. On a fresh database, the script saves three sample records and displays two London matches.
4. To run the lab script, use `node index.js`. The current entry point sets `salary` to `5555` for every document with `gender: "Female"` in `Week8.people`. Use the lab database and check the active call in `main()` before running a write operation.

For verification in MongoDB Compass, open `Week8.people` and apply the filter `{ city: { $exists: true } }` to view the saved city records.
