import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const files = ['app.js', 'monitoring-command.js', 'workforce-centre.js'];

for (const file of files) {
  const source = readFileSync(file, 'utf8');
  new Script(source, { filename: file });
  if (!html.includes(`<script src="${file}"></script>`)) {
    throw new Error(`index.html does not load ${file}`);
  }
}

const registry = readFileSync('../electiononline/docs/AI-WORKFORCE-PROJECT-REGISTER.json', 'utf8');
JSON.parse(registry);
console.log('Dashboard JavaScript syntax and workforce script registration passed.');
