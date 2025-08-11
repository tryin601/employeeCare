#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const epicId = process.argv[2];

if (!epicId) {
  console.error('❌ Error: Please provide an epic ID');
  console.error('Usage: npm run approve-plan <epic-id>');
  console.error('Example: npm run approve-plan epic-001');
  process.exit(1);
}

const plansDir = path.join(process.cwd(), 'plans');
const approvedDir = path.join(plansDir, 'approved');
const planFile = path.join(plansDir, `${epicId}-PLAN.md`);
const approvalFile = path.join(approvedDir, `${epicId}-approval.json`);

if (!fs.existsSync(planFile)) {
  console.error(`❌ Error: PLAN.md not found for ${epicId}`);
  console.error(`Expected file: ${planFile}`);
  process.exit(1);
}

if (fs.existsSync(approvalFile)) {
  console.warn(`⚠️  Warning: ${epicId} is already approved`);
  console.warn(`Approval file: ${approvalFile}`);
  process.exit(0);
}

const approval = {
  epicId: epicId,
  approvedAt: new Date().toISOString(),
  approvedBy: process.env.USER || 'unknown',
  planFile: `${epicId}-PLAN.md`,
  checksum: require('crypto')
    .createHash('md5')
    .update(fs.readFileSync(planFile, 'utf8'))
    .digest('hex')
};

fs.writeFileSync(approvalFile, JSON.stringify(approval, null, 2));

console.log(`✅ Successfully approved ${epicId}`);
console.log(`📄 Plan file: ${planFile}`);
console.log(`✓  Approval stored at: ${approvalFile}`);
console.log('\n📋 Approval details:');
console.log(JSON.stringify(approval, null, 2));
console.log('\n🚀 You can now proceed with implementation!');