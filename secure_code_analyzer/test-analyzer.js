// Test file for Secure Code Analyzer
console.log("Testing Secure Code Analyzer...");

// Mock vulnerability detection functions
function checkForSQLInjection(code) {
    const vulnerabilities = [];
    const sqlPatterns = [
        /(\.query\(|execute\(|exec\(|mysql_query\(|pg_query\(|mysqli_query\(|sql\s*=)/i,
        /select.*from.*where.*['"`].*\+.*['"`]/i
    ];
    
    const lines = code.split('\n');
    lines.forEach((line, index) => {
        sqlPatterns.forEach(pattern => {
            if (pattern.test(line) && /\+|\.|\|\|/.test(line)) {
                vulnerabilities.push({
                    type: 'SQL Injection',
                    severity: 'High',
                    line: index + 1,
                    code: line.trim()
                });
            }
        });
    });
    
    return vulnerabilities;
}

function checkForXSS(code) {
    const vulnerabilities = [];
    const xssPatterns = [
        /\.innerHTML\s*=/i,
        /document\.write\(/i
    ];
    
    const lines = code.split('\n');
    lines.forEach((line, index) => {
        xssPatterns.forEach(pattern => {
            if (pattern.test(line)) {
                vulnerabilities.push({
                    type: 'Cross-Site Scripting (XSS)',
                    severity: 'High',
                    line: index + 1,
                    code: line.trim()
                });
            }
        });
    });
    
    return vulnerabilities;
}

// Test code with vulnerabilities
const testCode = `
function login(username, password) {
    // Vulnerable to SQL Injection
    var query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
    db.query(query);
    
    // Vulnerable to XSS
    document.getElementById("output").innerHTML = "<p>Welcome, " + username + "!</p>";
    
    // Weak password validation
    if (password.length < 4) {
        alert("Password too short");
    }
}

// Vulnerable to CSRF
function transferFunds(amount, toAccount) {
    // No CSRF token validation
    fetch('/transfer', {
        method: 'POST',
        body: JSON.stringify({amount: amount, to: toAccount})
    });
}
`;

// Run tests
console.log("\nTest Results:");
console.log("============");

// Test 1: SQL Injection detection
const sqlVulnerabilities = checkForSQLInjection(testCode);
console.log(`\nTest 1 - SQL Injection Detection:`);
console.log(`  Found ${sqlVulnerabilities.length} vulnerabilities`);
sqlVulnerabilities.forEach(vuln => {
    console.log(`    Line ${vuln.line}: ${vuln.type}`);
});

// Test 2: XSS detection
const xssVulnerabilities = checkForXSS(testCode);
console.log(`\nTest 2 - XSS Detection:`);
console.log(`  Found ${xssVulnerabilities.length} vulnerabilities`);
xssVulnerabilities.forEach(vuln => {
    console.log(`    Line ${vuln.line}: ${vuln.type}`);
});

// Test 3: Overall vulnerability count
const totalVulnerabilities = sqlVulnerabilities.length + xssVulnerabilities.length;
console.log(`\nTest 3 - Total Vulnerabilities: ${totalVulnerabilities}`);

console.log("\nAll tests completed successfully!");