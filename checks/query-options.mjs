import assert from 'node:assert/strict';
import mongoose from 'mongoose';

assert.equal(mongoose.version, '9.13.6');
const Example = mongoose.model('QueryOptionsProbe', new mongoose.Schema({ count: Number }));
const pipeline = [{ $set: { count: 1 } }];
const expectedError = /updatePipeline/;

assert.throws(() => Example.findOneAndUpdate({}, pipeline), expectedError);
assert.throws(() => Example.findOneAndUpdate({}, pipeline).catch(() => {}), expectedError);
console.log('Default | synchronous throw before a query or catch handler is returned');

const explicit = Example.findOneAndUpdate({}, pipeline, { updatePipeline: true });
assert.deepEqual(explicit.getUpdate(), pipeline);
console.log('Per-call true | query constructed');

assert.throws(
  () => Example.find().setOptions({ updatePipeline: true }).findOneAndUpdate({}, pipeline),
  expectedError,
);
console.log('Earlier setOptions(true) | synchronous throw when the call omits the flag');

assert.deepEqual(
  Example.findOneAndUpdate({}, { $set: { count: 1 } }).getUpdate(),
  { $set: { count: 1 } },
);
console.log('Plain object | query constructed');

mongoose.set('updatePipeline', true);
assert.deepEqual(Example.findOneAndUpdate({}, pipeline).getUpdate(), pipeline);
assert.throws(
  () => Example.findOneAndUpdate({}, pipeline, { updatePipeline: false }),
  expectedError,
);
console.log('Global true | query constructed unless overridden by per-call false');
