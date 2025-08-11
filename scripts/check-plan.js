#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const epicId = process.argv[2];
const plansDir = path.join(process.cwd(), 'plans');
const approvedDir = path.join(plansDir, 'approved');

function checkSpecificPlan(epicId) {
  const planFile = path.join(plansDir, `${epicId}-PLAN.md`);
  const approvalFile = path.join(approvedDir, `${epicId}-approval.json`);

  console.log(`\n📋 Checking ${epicId}...`);

  if (!fs.existsSync(planFile)) {
    console.log(`❌ PLAN.md not found for ${epicId}`);
    return false;
  }

  if (!fs.existsSync(approvalFile)) {
    console.log(`⏸️  ${epicId} is NOT approved`);
    console.log(`   Plan exists at: ${planFile}`);
    console.log(`   Run: npm run approve-plan ${epicId}`);
    return false;
  }

  const approval = JSON.parse(fs.readFileSync(approvalFile, 'utf8'));
  const currentChecksum = require('crypto')
    .createHash('md5')
    .update(fs.readFileSync(planFile, 'utf8'))
    .digest('hex');

  if (approval.checksum !== currentChecksum) {
    console.log(`⚠️  ${epicId} approval is OUTDATED`);
    console.log(`   PLAN.md was modified after approval`);
    console.log(`   Re-approval required: npm run approve-plan ${epicId}`);
    return false;
  }

  console.log(`✅ ${epicId} is APPROVED`);
  console.log(`   Approved by: ${approval.approvedBy}`);
  console.log(`   Approved at: ${approval.approvedAt}`);
  return true;
}

function listAllPlans() {
  console.log('\n📂 All Plans Status:\n');
  
  if (!fs.existsSync(plansDir)) {
    console.log('❌ No plans directory found');
    return;
  }

  const planFiles = fs.readdirSync(plansDir)
    .filter(f => f.endsWith('-PLAN.md'))
    .sort();

  if (planFiles.length === 0) {
    console.log('📭 No PLAN.md files found');
    return;
  }

  let approved = 0;
  let unapproved = 0;

  planFiles.forEach(file => {
    const epicId = file.replace('-PLAN.md', '');
    const approvalFile = path.join(approvedDir, `${epicId}-approval.json`);
    
    if (fs.existsSync(approvalFile)) {
      const approval = JSON.parse(fs.readFileSync(approvalFile, 'utf8'));
      console.log(`✅ ${epicId} - Approved on ${new Date(approval.approvedAt).toLocaleDateString()}`);
      approved++;
    } else {
      console.log(`⏸️  ${epicId} - Not approved`);
      unapproved++;
    }
  });

  console.log(`\n📊 Summary: ${approved} approved, ${unapproved} pending approval`);
}

if (epicId) {
  checkSpecificPlan(epicId);
} else {
  listAllPlans();
  console.log('\n💡 Tip: Use "npm run check-plan <epic-id>" to check a specific plan');
}