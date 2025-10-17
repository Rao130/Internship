// Secure Code Analyzer - OWASP Top 10 Scanner
class SecureCodeAnalyzer {
    constructor() {
        this.vulnerabilities = [];
        this.owaspTop10 = {
            'A01:2021': {
                name: 'Broken Access Control',
                description: 'Restrictions on what authenticated users are allowed to do are often not properly enforced.'
            },
            'A02:2021': {
                name: 'Cryptographic Failures',
                description: 'Failure to protect data, such as passwords, financial data, and personal information.'
            },
            'A03:2021': {
                name: 'Injection',
                description: 'When untrusted data is sent to an interpreter as part of a command or query.'
            },
            'A04:2021': {
                name: 'Insecure Design',
                description: 'Design and architectural flaws that lead to security vulnerabilities.'
            },
            'A05:2021': {
                name: 'Security Misconfiguration',
                description: 'Insecure default configurations, incomplete or ad hoc configurations.'
            },
            'A06:2021': {
                name: 'Vulnerable and Outdated Components',
                description: 'Using components with known vulnerabilities.'
            },
            'A07:2021': {
                name: 'Identification and Authentication Failures',
                description: 'Related to identification and authentication failures.'
            },
            'A08:2021': {
                name: 'Software and Data Integrity Failures',
                description: 'Inadequate integrity controls for software updates and critical data.'
            },
            'A09:2021': {
                name: 'Security Logging and Monitoring Failures',
                description: 'Insufficient logging and monitoring, and incident response.'
            },
            'A10:2021': {
                name: 'Server-Side Request Forgery',
                description: 'Triggering remote requests without validating user-supplied URLs.'
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        console.log("Secure Code Analyzer initialized");
    }
    
    setupEventListeners() {
        document.getElementById('scan-button').addEventListener('click', () => this.scanCode());
        document.getElementById('file-upload').addEventListener('change', (e) => this.handleFileUpload(e));
    }
    
    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('code-input').value = e.target.result;
        };
        reader.readAsText(file);
    }
    
    scanCode() {
        const code = document.getElementById('code-input').value;
        if (!code.trim()) {
            alert("Please enter code to analyze");
            return;
        }
        
        // Show loading state
        const scanButton = document.getElementById('scan-button');
        const originalText = scanButton.innerHTML;
        scanButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scanning...';
        scanButton.disabled = true;
        
        // Simulate scanning delay
        setTimeout(() => {
            this.vulnerabilities = this.analyzeCode(code);
            this.displayResults();
            
            // Restore button
            scanButton.innerHTML = originalText;
            scanButton.disabled = false;
        }, 1500);
    }
    
    analyzeCode(code) {
        const vulnerabilities = [];
        const lines = code.split('\n');
        
        // Check for common vulnerabilities
        vulnerabilities.push(...this.checkForSQLInjection(code, lines));
        vulnerabilities.push(...this.checkForXSS(code, lines));
        vulnerabilities.push(...this.checkForInsecureAuthentication(code, lines));
        vulnerabilities.push(...this.checkForWeakCrypto(code, lines));
        vulnerabilities.push(...this.checkForHardcodedSecrets(code, lines));
        vulnerabilities.push(...this.checkForPathTraversal(code, lines));
        vulnerabilities.push(...this.checkForCSRF(code, lines));
        vulnerabilities.push(...this.checkForCommandInjection(code, lines));
        
        return vulnerabilities;
    }
    
    checkForSQLInjection(code, lines) {
        const vulnerabilities = [];
        const sqlPatterns = [
            /(\.query\(|execute\(|exec\(|mysql_query\(|pg_query\(|mysqli_query\(|sql\s*=)/i,
            /select.*from.*where.*['"`].*\+.*['"`]/i,
            /insert.*into.*values.*['"`].*\+.*['"`]/i,
            /update.*set.*['"`].*\+.*['"`]/i,
            /delete.*from.*where.*['"`].*\+.*['"`]/i
        ];
        
        lines.forEach((line, index) => {
            sqlPatterns.forEach(pattern => {
                if (pattern.test(line)) {
                    // Check if it's a vulnerable concatenation
                    if (/\+|\.|\|\|/.test(line) && /['"`].*\s*\+|\+.*['"`]/.test(line)) {
                        vulnerabilities.push({
                            id: 'A03:2021',
                            name: 'SQL Injection',
                            severity: 'High',
                            description: 'Potential SQL injection vulnerability detected in database query construction.',
                            line: index + 1,
                            code: line.trim(),
                            solution: 'Use parameterized queries or prepared statements instead of string concatenation.',
                            example: this.getAutoPatchExample('sql-injection')
                        });
                    }
                }
            });
        });
        
        return vulnerabilities;
    }
    
    checkForXSS(code, lines) {
        const vulnerabilities = [];
        const xssPatterns = [
            /\.innerHTML\s*=/i,
            /\.outerHTML\s*=/i,
            /document\.write\(/i,
            /eval\(/i,
            /new Function\(/i
        ];
        
        lines.forEach((line, index) => {
            xssPatterns.forEach(pattern => {
                if (pattern.test(line)) {
                    vulnerabilities.push({
                        id: 'A03:2021',
                        name: 'Cross-Site Scripting (XSS)',
                        severity: 'High',
                        description: 'Potential XSS vulnerability detected in DOM manipulation.',
                        line: index + 1,
                        code: line.trim(),
                        solution: 'Use textContent instead of innerHTML, or properly sanitize user input before rendering.',
                        example: this.getAutoPatchExample('xss')
                    });
                }
            });
        });
        
        return vulnerabilities;
    }
    
    checkForInsecureAuthentication(code, lines) {
        const vulnerabilities = [];
        const authPatterns = [
            /password\s*==/i,
            /password\s*===/i,
            /pass\s*==/i,
            /pass\s*===/i
        ];
        
        lines.forEach((line, index) => {
            authPatterns.forEach(pattern => {
                if (pattern.test(line)) {
                    vulnerabilities.push({
                        id: 'A07:2021',
                        name: 'Insecure Authentication',
                        severity: 'Medium',
                        description: 'Potential weak authentication mechanism detected.',
                        line: index + 1,
                        code: line.trim(),
                        solution: 'Use secure password hashing (bcrypt, scrypt, Argon2) and implement proper authentication flows.',
                        example: this.getAutoPatchExample('auth')
                    });
                }
            });
        });
        
        return vulnerabilities;
    }
    
    checkForWeakCrypto(code, lines) {
        const vulnerabilities = [];
        const cryptoPatterns = [
            /md5\(/i,
            /sha1\(/i,
            /MD5\(/i,
            /SHA1\(/i
        ];
        
        lines.forEach((line, index) => {
            cryptoPatterns.forEach(pattern => {
                if (pattern.test(line)) {
                    vulnerabilities.push({
                        id: 'A02:2021',
                        name: 'Weak Cryptographic Hash',
                        severity: 'High',
                        description: 'Weak cryptographic hash function detected.',
                        line: index + 1,
                        code: line.trim(),
                        solution: 'Use strong cryptographic hash functions like SHA-256 or SHA-3.',
                        example: this.getAutoPatchExample('crypto')
                    });
                }
            });
        });
        
        return vulnerabilities;
    }
    
    checkForHardcodedSecrets(code, lines) {
        const vulnerabilities = [];
        const secretPatterns = [
            /password\s*=\s*['"][^'"]{1,8}['"]/i,
            /secret\s*=\s*['"][^'"]+['"]/i,
            /api[key]?\s*=\s*['"][^'"]+['"]/i,
            /token\s*=\s*['"][^'"]+['"]/i
        ];
        
        lines.forEach((line, index) => {
            secretPatterns.forEach(pattern => {
                if (pattern.test(line)) {
                    vulnerabilities.push({
                        id: 'A07:2021',
                        name: 'Hardcoded Secrets',
                        severity: 'Critical',
                        description: 'Hardcoded secret or password detected in source code.',
                        line: index + 1,
                        code: line.trim(),
                        solution: 'Store secrets in environment variables or secure configuration files.',
                        example: this.getAutoPatchExample('secrets')
                    });
                }
            });
        });
        
        return vulnerabilities;
    }
    
    checkForPathTraversal(code, lines) {
        const vulnerabilities = [];
        const pathPatterns = [
            /(\.\.\/)+/i,
            /(\.\.\\)+/i,
            /path\.join\(.*\.\./i
        ];
        
        lines.forEach((line, index) => {
            pathPatterns.forEach(pattern => {
                if (pattern.test(line)) {
                    vulnerabilities.push({
                        id: 'A01:2021',
                        name: 'Path Traversal',
                        severity: 'High',
                        description: 'Potential path traversal vulnerability detected.',
                        line: index + 1,
                        code: line.trim(),
                        solution: 'Validate and sanitize all file paths, and use secure file access methods.',
                        example: this.getAutoPatchExample('path-traversal')
                    });
                }
            });
        });
        
        return vulnerabilities;
    }
    
    checkForCSRF(code, lines) {
        const vulnerabilities = [];
        const csrfPatterns = [
            /fetch\(['"`\/][^'"]*post/i,
            /axios\.post\(/i,
            /xmlhttprequest/i
        ];
        
        let hasCSRFProtection = /csrf|xsrf|token/i.test(code);
        
        if (!hasCSRFProtection) {
            lines.forEach((line, index) => {
                csrfPatterns.forEach(pattern => {
                    if (pattern.test(line)) {
                        vulnerabilities.push({
                            id: 'A01:2021',
                            name: 'Cross-Site Request Forgery (CSRF)',
                            severity: 'Medium',
                            description: 'Potential CSRF vulnerability detected in HTTP request.',
                            line: index + 1,
                            code: line.trim(),
                            solution: 'Implement CSRF tokens for all state-changing requests.',
                            example: this.getAutoPatchExample('csrf')
                        });
                    }
                });
            });
        }
        
        return vulnerabilities;
    }
    
    checkForCommandInjection(code, lines) {
        const vulnerabilities = [];
        const cmdPatterns = [
            /exec\(/i,
            /spawn\(/i,
            /system\(/i,
            /shell_exec\(/i
        ];
        
        lines.forEach((line, index) => {
            cmdPatterns.forEach(pattern => {
                if (pattern.test(line)) {
                    // Check if user input is used directly
                    if (/\+|\.|\$\{.*\}/.test(line)) {
                        vulnerabilities.push({
                            id: 'A03:2021',
                            name: 'Command Injection',
                            severity: 'Critical',
                            description: 'Potential command injection vulnerability detected.',
                            line: index + 1,
                            code: line.trim(),
                            solution: 'Avoid using user input in system commands. Use safe APIs or properly sanitize input.',
                            example: this.getAutoPatchExample('cmd-injection')
                        });
                    }
                }
            });
        });
        
        return vulnerabilities;
    }
    
    getAutoPatchExample(vulnType) {
        const examples = {
            'sql-injection': {
                before: `var query = "SELECT * FROM users WHERE id = " + userId;`,
                after: `// Use parameterized queries\nconst query = "SELECT * FROM users WHERE id = ?";\nconnection.execute(query, [userId]);`
            },
            'xss': {
                before: `document.getElementById("output").innerHTML = userInput;`,
                after: `// Use textContent for plain text or sanitize HTML\ndocument.getElementById("output").textContent = userInput;\n// Or use a sanitization library like DOMPurify\n// document.getElementById("output").innerHTML = DOMPurify.sanitize(userInput);`
            },
            'auth': {
                before: `if (password == "123456") { /* login */ }`,
                after: `// Use proper password hashing\nconst isValid = await bcrypt.compare(password, hashedPassword);`
            },
            'crypto': {
                before: `const hash = md5(password);`,
                after: `// Use strong hashing algorithms\nconst hash = crypto.createHash('sha256').update(password).digest('hex');`
            },
            'secrets': {
                before: `const apiKey = "sk-1234567890abcdef";`,
                after: `// Store secrets in environment variables\nconst apiKey = process.env.API_KEY;`
            },
            'path-traversal': {
                before: `const filePath = "/uploads/" + filename;`,
                after: `// Validate and sanitize file paths\nconst path = require('path');\nconst safePath = path.resolve('/uploads') + path.normalize(filename).replace(/^(\.\.[\/\\])+/, '');`
            },
            'csrf': {
                before: `fetch('/transfer', { method: 'POST', body: JSON.stringify(data) });`,
                after: `// Include CSRF token
const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
fetch('/transfer', { 
  method: 'POST', 
  headers: { 'X-CSRF-Token': csrfToken },
  body: JSON.stringify(data) 
});`
            },
            'cmd-injection': {
                before: `exec("ping " + userInput);`,
                after: `// Validate and sanitize input or use safe APIs\nif (isValidIP(userInput)) {\n  exec("ping " + sanitize(userInput));\n}`
            }
        };
        
        return examples[vulnType] || { before: 'N/A', after: 'N/A' };
    }
    
    displayResults() {
        const summaryContainer = document.getElementById('scan-summary');
        const vulnerabilitiesList = document.getElementById('vulnerabilities-list');
        
        // Display summary
        const severityCounts = {
            critical: 0,
            high: 0,
            medium: 0,
            low: 0
        };
        
        this.vulnerabilities.forEach(vuln => {
            const severity = vuln.severity.toLowerCase();
            if (severityCounts.hasOwnProperty(severity)) {
                severityCounts[severity]++;
            }
        });
        
        summaryContainer.innerHTML = `
            <div class="summary-stats">
                <div class="stat-card critical">
                    <div class="stat-value">${severityCounts.critical}</div>
                    <div class="stat-label">Critical</div>
                </div>
                <div class="stat-card high">
                    <div class="stat-value">${severityCounts.high}</div>
                    <div class="stat-label">High</div>
                </div>
                <div class="stat-card medium">
                    <div class="stat-value">${severityCounts.medium}</div>
                    <div class="stat-label">Medium</div>
                </div>
                <div class="stat-card low">
                    <div class="stat-value">${severityCounts.low}</div>
                    <div class="stat-label">Low</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${this.vulnerabilities.length}</div>
                    <div class="stat-label">Total Issues</div>
                </div>
            </div>
        `;
        
        // Display vulnerabilities
        if (this.vulnerabilities.length === 0) {
            vulnerabilitiesList.innerHTML = `
                <div class="no-vulnerabilities">
                    <i class="fas fa-check-circle"></i>
                    <h3>No vulnerabilities detected</h3>
                    <p>Your code appears to be secure based on the analysis.</p>
                </div>
            `;
            return;
        }
        
        vulnerabilitiesList.innerHTML = '';
        this.vulnerabilities.forEach((vuln, index) => {
            const vulnElement = document.createElement('div');
            vulnElement.className = `vulnerability-item ${vuln.severity.toLowerCase()}`;
            vulnElement.innerHTML = `
                <div class="vuln-header">
                    <div class="vuln-title">${vuln.name} (${vuln.id})</div>
                    <div class="vuln-severity ${vuln.severity.toLowerCase()}">${vuln.severity}</div>
                </div>
                <div class="vuln-description">
                    ${vuln.description}
                    <div class="vuln-code">Line ${vuln.line}: ${vuln.code}</div>
                </div>
                <div class="vuln-solution">
                    <div class="solution-title">Recommended Solution:</div>
                    <div class="solution-content">
                        ${vuln.solution}
                        <pre>${vuln.example.before}</pre>
                        <div style="text-align: center; margin: 10px 0; color: #00c9ff;">↓ Auto-patch suggestion ↓</div>
                        <pre>${vuln.example.after}</pre>
                        ${document.getElementById('auto-patch').checked ? 
                            `<button class="auto-patch-btn" data-index="${index}">
                                <i class="fas fa-magic"></i> Apply Auto-Patch
                            </button>` : ''}
                    </div>
                </div>
            `;
            vulnerabilitiesList.appendChild(vulnElement);
        });
        
        // Add event listeners for auto-patch buttons
        document.querySelectorAll('.auto-patch-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = e.target.dataset.index || e.target.parentElement.dataset.index;
                this.applyAutoPatch(index);
            });
        });
    }
    
    applyAutoPatch(index) {
        const vuln = this.vulnerabilities[index];
        if (!vuln) return;
        
        alert(`Auto-patch applied for ${vuln.name}!

In a real implementation, this would modify your code with the suggested fix.

Example fix:
${vuln.example.after}`);
    }
}

// Initialize the analyzer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.codeAnalyzer = new SecureCodeAnalyzer();
});