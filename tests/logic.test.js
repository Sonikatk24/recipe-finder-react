import test from 'node:test'
import assert from 'node:assert'
import { find } from '../src/logic.js'

test('find', () => {
  assert.strictEqual(find([['A','rice, egg']],'egg').length, 1)
})
