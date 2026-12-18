/**
 * D492 CompTIA Data+ (DA0-002) Live Teach-Back Portal
 * Decentralized Configuration File
 */
window.TEACHBACK_CONFIG = {
  course: {
    code: "D492",
    examCode: "DA0-002",
    title: "D492 CompTIA Data+ Teach-Back",
    subtitle: "Live 40-Question Assessment"
  },

  firebaseConfig: {
    apiKey: "AIzaSyAigjHU-kJYhcAoXR1gcri1lMl6eJ_zY9Y",
    authDomain: "d492-teachback.firebaseapp.com",
    projectId: "d492-teachback",
    storageBucket: "d492-teachback.firebasestorage.app",
    messagingSenderId: "661082994669",
    appId: "1:661082994669:web:1139c8ae58645ddcb419e4"
  },

  rules: {
    questionsPerDomain: 8,
    totalQuestions: 40,
    passThresholdCorrect: 32,
    sessionMaxHours: 24,
    showStudentScoreCount: true,
    showStudentPassFail: false,
    showStudentTierLabels: false
  },

  // Colors used on both sides; text labels shown on Instructor side only
  domainTiers: [
    { label: "Exemplary",    minPct: 87.5, color: "#10b981", bg: "rgba(16, 185, 129, 0.16)" }, // 7-8 / 8
    { label: "Competent",    minPct: 62.5, color: "#f59e0b", bg: "rgba(245, 158, 11, 0.16)" }, // 5-6 / 8
    { label: "Needs Review", minPct: 0,    color: "#ef4444", bg: "rgba(239, 68, 68, 0.16)"  }  // 0-4 / 8
  ],

  domains: [
    { id: 1, name: "Data Concepts & Environments",   color: "#38bdf8" },
    { id: 2, name: "Data Acquisition & Preparation", color: "#a855f7" },
    { id: 3, name: "Data Analysis",                  color: "#f59e0b" },
    { id: 4, name: "Visualization & Reporting",      color: "#10b981" },
    { id: 5, name: "Data Governance",                color: "#ec4899" }
  ],

  notices: {
    studentWipeNotice: "Save or print your PDF summary now. Once this session closes, your results will be permanently wiped.",
    instructorWipeNotice: "Save or print the student PDF summary now. Clicking 'End & Delete Session' will permanently wipe this anonymous session."
  }
};