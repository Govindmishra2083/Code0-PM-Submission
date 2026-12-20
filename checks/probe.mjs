// Minimal reproduction for the Mongoose 9.13.6 array-update guard.
// This probe always starts its own temporary database.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import mongoose from 'mongoose';

const db = await MongoMemoryServer.create({ binary: { version: '7.0.14' } });
try {
  assert.equal(mongoose.version, '9.13.6');
  await mongoose.connect(db.getUri());
  const Asset = mongoose.model('ProbeAsset', new mongoose.Schema({
    owner: mongoose.Schema.Types.ObjectId,
    loan: { type: new mongoose.Schema({ loanId: String }, { _id: false }), default: null },
    history: [mongoose.Schema.Types.Mixed],
    revision: { type: Number, default: 0 },
  }));
  const owner = new mongoose.Types.ObjectId();
  const loanId = randomUUID();
  const row = await Asset.create({ owner, loan: { loanId } });
  const filter = { owner, _id: row._id, 'loan.loanId': loanId };
  const pipeline = [{ $set: {
    history: { $slice: [{ $concatArrays: [
      [{ $mergeObjects: ['$loan', { returnedAt: '$$NOW' }] }], '$history',
    ] }, 25] },
    loan: null,
    revision: { $add: ['$revision', 1] },
  } }];

  let calls = 0;
  mongoose.set('debug', (_collection, method) => {
    if (method === 'findOneAndUpdate') calls++;
  });

  await assert.rejects(async () => {
    await Asset.findOneAndUpdate(filter, pipeline, { returnDocument: 'after' });
  }, /updatePipeline/);
  assert.equal(calls, 0);
  const unchanged = await Asset.findById(row._id);
  assert.equal(unchanged.loan.loanId, loanId);
  assert.equal(unchanged.history.length, 0);
  console.log('Omitted flag | 0 collection updates | loan still active');

  const saved = await Asset.findOneAndUpdate(filter, pipeline, {
    returnDocument: 'after', updatePipeline: true,
  });
  assert.equal(calls, 1);
  assert.equal(saved.loan, null);
  assert.equal(saved.history.length, 1);
  assert.equal(saved.history[0].loanId, loanId);
  assert.equal(saved.revision, 1);
  console.log('Enabled flag | 1 collection update | 1 return archived');
} finally {
  await mongoose.disconnect();
  await db.stop();
}
