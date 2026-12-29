import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('vocabulary source columns preserve audio paths, row order and duplicate words', () => {
  const result = spawnSync('python', ['-X', 'utf8', '-c', `
import importlib.util, sys
sys.path.insert(0, 'scripts/curriculum')
spec = importlib.util.spec_from_file_location('importer', 'scripts/curriculum/import-curriculum.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
old = {1: {'A': 'Section ID', 'B': 'English word', 'C': 'ImagePath', 'D': 'AudioPath'},
       2: {'A': 'english-2-b1-s00', 'B': 'cat', 'C': '/images/cat.webp', 'D': '/audio/en-gb/cat.mp3'},
       3: {'A': 'english-2-b1-s00', 'B': 'cat', 'C': '/images/cat.webp', 'D': 'no audio'}}
new = {1: {'A': 'Section ID', 'B': 'English word', 'C': 'ImagePath', 'D': 'Image Source', 'E': 'AI Tool', 'F': 'AudioPath'},
       2: {'A': 'english-2-b1-s00', 'B': 'cat', 'C': '/images/cat.webp', 'D': 'AI-generated image', 'E': 'ChatGPT', 'F': '/audio/en-gb/cat.mp3'},
       3: {'A': 'english-2-b1-s00', 'B': 'cat', 'C': '/images/cat.webp', 'D': 'AI-generated image', 'E': 'ChatGPT', 'F': 'no audio'}}
before = module.combine_subject_vocabulary({'english_vocabulary_list': old})
after = module.combine_subject_vocabulary({'english_vocabulary_list': new})
assert before == after
assert after[2]['G'] == '/audio/en-gb/cat.mp3'
assert after[3]['G'] == ''
assert len(after) == 3
`], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
});
