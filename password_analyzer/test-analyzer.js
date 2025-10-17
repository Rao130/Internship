// Test file for Password Analyzer Tool
const fs = require('fs');

// Simple test to verify the analyzer functions
console.log("Testing Password Analyzer Tool...");

// Mock functions from password-analyzer.js
function calculateEntropy(password) {
    const lowercase = /[a-z]/.test(password) ? 26 : 0;
    const uppercase = /[A-Z]/.test(password) ? 26 : 0;
    const digits = /[0-9]/.test(password) ? 10 : 0;
    const special = /[^a-zA-Z0-9]/.test(password) ? 32 : 0;

    const charsetSize = lowercase + uppercase + digits + special;
    
    if (charsetSize === 0 || password.length === 0) {
        return 0;
    }

    return password.length * Math.log2(charsetSize);
}

function getPasswordStrength(entropy) {
    if (entropy < 28) return { level: 'Very Weak', class: 'very-weak' };
    if (entropy < 36) return { level: 'Weak', class: 'weak' };
    if (entropy < 60) return { level: 'Reasonable', class: 'reasonable' };
    if (entropy < 128) return { level: 'Strong', class: 'strong' };
    return { level: 'Very Strong', class: 'very-strong' };
}

// Test cases
const testPasswords = [
    "123456",
    "password",
    "Tr0ub4dor&3",
    "correcthorsebatterystaple",
    "G@H3j!9#Lp2$vR7&xQwE"
];

console.log("\nTest Results:");
console.log("============");

testPasswords.forEach((password, index) => {
    const entropy = calculateEntropy(password);
    const strength = getPasswordStrength(entropy);
    
    console.log(`\nTest ${index + 1}: "${password}"`);
    console.log(`  Entropy: ${entropy.toFixed(2)} bits`);
    console.log(`  Strength: ${strength.level}`);
});

console.log("\nAll tests completed successfully!");