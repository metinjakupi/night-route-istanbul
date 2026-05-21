const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
const bannedAbsolutePhrases = [
  /\bdangerous\b/i,
  /\bunsafe\b/i,
  /\bavoid this area\b/i,
  /\bcrime hotspot\b/i
];

function readJson(relativePath) {
  const fullPath = path.join(root, relativePath);
  assert.ok(fs.existsSync(fullPath), `${relativePath} must exist`);
  return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

function assertCoordinatePair(value, label) {
  assert.ok(Array.isArray(value), `${label} must be [lat, lon]`);
  assert.strictEqual(value.length, 2, `${label} must contain exactly 2 numbers`);
  assert.ok(Number.isFinite(value[0]), `${label}[0] must be a finite latitude`);
  assert.ok(Number.isFinite(value[1]), `${label}[1] must be a finite longitude`);
  assert.ok(value[0] > 40 && value[0] < 42, `${label}[0] should be near Istanbul`);
  assert.ok(value[1] > 28 && value[1] < 30, `${label}[1] should be near Istanbul`);
}

function assertSafeWording(text, label) {
  for (const pattern of bannedAbsolutePhrases) {
    assert.ok(!pattern.test(text), `${label} contains absolute/unsafe wording: ${pattern}`);
  }
}

const areas = readJson('data/areas.json');
const pois = readJson('data/pois.json');
const reports = readJson('data/reports.json');

assert.ok(Array.isArray(areas), 'areas.json must be an array');
assert.ok(areas.length >= 8, 'areas.json must include at least 8 Istanbul tourist areas');

const ids = new Set();
for (const area of areas) {
  assert.ok(area.id, 'area.id is required');
  assert.ok(!ids.has(area.id), `duplicate area id: ${area.id}`);
  ids.add(area.id);
  assert.ok(area.name, `${area.id}.name is required`);
  assertCoordinatePair(area.center, `${area.id}.center`);
  assert.ok(Number.isInteger(area.score), `${area.id}.score must be an integer`);
  assert.ok(area.score >= 1 && area.score <= 5, `${area.id}.score must be 1-5`);
  assert.ok(['Low', 'Medium', 'High', 'Low-Medium'].includes(area.confidence), `${area.id}.confidence is invalid`);
  assert.ok(area.title, `${area.id}.title is required`);
  assert.ok(area.text, `${area.id}.text is required`);
  assert.ok(area.night_advice, `${area.id}.night_advice is required`);
  assert.ok(area.source && area.source.summary, `${area.id}.source.summary is required`);
  assert.ok(area.source.status, `${area.id}.source.status is required`);
  assert.ok(area.last_checked, `${area.id}.last_checked is required`);
  assert.ok(Array.isArray(area.tags) && area.tags.length > 0, `${area.id}.tags are required`);
  assertSafeWording(`${area.title} ${area.text} ${area.night_advice} ${area.source.summary}`, area.id);
}

assert.ok(Array.isArray(pois), 'pois.json must be an array');
assert.ok(pois.length >= 8, 'pois.json must include useful tourist/help POIs');
for (const poi of pois) {
  assert.ok(poi.name, 'poi.name is required');
  assert.ok(['Tourist spot', 'Transit', 'Help point'].includes(poi.type), `${poi.name}.type is invalid`);
  assertCoordinatePair(poi.coords, `${poi.name}.coords`);
}

assert.ok(Array.isArray(reports), 'reports.json must be an array');
for (const report of reports) {
  assert.ok(ids.has(report.area_id), `report.area_id must match an area: ${report.area_id}`);
  assert.ok(report.type, 'report.type is required');
  assert.ok(report.text, 'report.text is required');
  assertSafeWording(report.text, `${report.area_id} report`);
}

console.log(`Validated ${areas.length} areas, ${pois.length} POIs, ${reports.length} reports.`);
