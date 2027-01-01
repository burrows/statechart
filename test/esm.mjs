import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import Statechart, { Machine, Node, State } from '@corey.burrows/statechart';

const toggle = new Statechart({}, (s) => {
  s.state('on', (s) => s.on('toggle', '../off'));
  s.state('off', (s) => s.on('toggle', '../on'));
});

const initial = toggle.initialState;
assert.deepEqual(initial.paths, ['/on']);
assert.deepEqual(toggle.send(initial, { type: 'toggle' }).paths, ['/off']);

const commonjs = createRequire(import.meta.url)('@corey.burrows/statechart');
assert.equal(Statechart, commonjs.default);
assert.equal(Machine, commonjs.Machine);
assert.equal(Node, commonjs.Node);
assert.equal(State, commonjs.State);
