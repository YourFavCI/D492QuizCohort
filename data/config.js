/**
 * ============================================================================
 * D492 COMPTIA DATA+ (DA0-002) - LIVE TEACH-BACK PORTAL
 * DECENTRALIZED CONFIGURATION FILE (data/config.js)
 * ============================================================================
 * Edit thresholds, Firebase keys, and domain tier labels here without touching
 * the HTML or JS engine files.
 */

window.TEACHBACK_CONFIG = {
  course: {
    code: "D492",
    examCode: "DA0-002",
    title: "D492 CompTIA Data+ Teach-Back",
    subtitle: "Live 40-Question Readiness Assessment"
  },

  // Live Firebase Firestore config (Spark Plan - Anonymous sessions only)
  firebaseConfig: {
    apiKey: "AIzaSyAigjHU-kJYhcAoXR1gcri1lMl6eJ_zY9Y",
    authDomain: "d492-teachback.firebaseapp.com",
    projectId: "d492-teachback",
    storageBucket: "d492-teachback.firebasestorage.app",
    messagingSenderId: "661082994669",
    appId: "1:661082994669:web:1139c8ae58645ddcb419e4"
  },

  // Core Teach-Back Assessment Rules
  rules: {
    questionsPerDomain: 8,        // 8 random questions x 5 domains = 40 total
    totalQuestions: 40,
    passThresholdCorrect: 32,     // 32/40 = 80% (Instructor-side only)
    sessionMaxHours: 24,          // Stale sessions older than 24h auto-flagged
    showStudentScoreCount: true,  // Shows X/40 count to student
    showStudentPassFail: false    // Kept false: only instructor decides Pass/Review
  },

  // Domain Readiness Tiers (out of 8 questions per domain)
  // Adjust min/max later if questionsPerDomain changes.
  domainTiers: [
    { label: "Exemplary",    minPct: 87.5, color: "#10b981", bg: "rgba(16, 185, 129, 0.16)" }, // 7-8 / 8
    { label: "Competent",    minPct: 62.5, color: "#f59e0b", bg: "rgba(245, 158, 11, 0.16)" }, // 5-6 / 8
    { label: "Needs Review", minPct: 0,    color: "#ef4444", bg: "rgba(239, 68, 68, 0.16)"  }  // 0-4 / 8
  ],

  // Official DA0-002 Domains
  domains: [
    { id: 1, name: "Data Concepts & Environments",   color: "#38bdf8" },
    { id: 2, name: "Data Acquisition & Preparation", color: "#a855f7" },
    { id: 3, name: "Data Analysis",                  color: "#f59e0b" },
    { id: 4, name: "Visualization & Reporting",      color: "#10b981" },
    { id: 5, name: "Data Governance",                color: "#ec4899" }
  ],

  // End-of-Session Notices
  notices: {
    studentWipeNotice: "Save or print your PDF summary now. Once this session closes, your results will be permanently wiped.",
    instructorWipeNotice: "Save or print the student PDF summary now. Clicking 'End & Delete Session' will permanently wipe this anonymous session."
  }
};