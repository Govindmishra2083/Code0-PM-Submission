# Reproducing the Mongoose finding

The standalone probe tests one question from the Code0 design review. If a return is written as an update pipeline, will Mongoose 9.13.6 send it to MongoDB with its default settings?

## Run the probe

Use Node.js 22.20 or 24 and npm. From this `checks` directory, install the locked dependencies and run both probes.

```sh
npm ci
npm test
```

The query probe runs first. The database probe then starts an isolated MongoDB 7.0.14 process using mongodb-memory-server-core. The first run needs the packages and a platform-compatible MongoDB binary. It uses a generated loan and an ephemeral database. It does not read the app, its environment file or a database connection string.

The recorded output was

```text
Omitted flag | 0 collection updates | loan still active
Enabled flag | 1 collection update | 1 return archived
```

Both calls use the same criteria, pipeline and post-update return setting. The only changed query option is `updatePipeline: true`. The first failure does not mutate the data, so both attempts start from the same loan. The Mongoose debug hook counts calls to the collection method. The assertions also inspect the unchanged record and the returned document.

The result applies to the named version with default global settings. A global configuration or another release can change the result. The probe covers one return. It cannot establish concurrency, access control or the correctness of a full app.

- [Public repository](https://github.com/Automattic/mongoose)
- [Model entry point at 9.13.6](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2489-L2503)
- [Option check before execution](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612)
- [Collection call](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3702) and [driver adapter](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/drivers/node-mongodb-native/collection.js#L195)
- [Upstream test group for option precedence](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/test/model.test.js#L7351)

## Focused UI evidence

[vitest-summary.json](vitest-summary.json) is a reduced export of an actual Kitroom run using Vitest 5.1.2. It retains only the project-relative file name, test names and statuses. Anyone who already has the Kitroom source and dependencies can reproduce the selection from its project root.

```sh
npm run test:ui -- tests/desk.test.jsx -t "sends a single checkout on a double-click and uses the returned record" --reporter=json
```

The selected case passed, with six other tests skipped in this focused run. Those skips are a consequence of the filter. The full 16-test UI and shared suite passed separately. At the time of the study, the backend suite passed all 13 checks, including 50 pairs of competing checkouts. The counts and file positions in the PDFs refer to that study snapshot. The sample application's source is outside this repository.

## Run the query construction probe

After installing the same dependencies in this directory, run this command.

```sh
npm run test:query
```

This checks the default synchronous error, the per-call flag, an earlier setOptions call, plain object updates, and precedence between global and per-call options. It never opens a database connection. The main probe checks what reaches MongoDB and what changes in the stored document. The upstream Mocha suite was inspected but not run.
