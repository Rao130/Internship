# Secure Code Analyzer - OWASP Top 10 Scanner

A comprehensive tool for scanning code for OWASP Top 10 vulnerabilities and providing auto-patching suggestions.

## Features

1. **OWASP Top 10 Vulnerability Detection**
   - Scans code for all 10 OWASP Top 10 vulnerabilities
   - Identifies security issues in multiple programming languages
   - Provides detailed vulnerability reports

2. **Auto-Patching Suggestions**
   - Offers code examples for fixing vulnerabilities
   - Shows before/after code comparisons
   - Provides implementation guidance

3. **Multi-Language Support**
   - JavaScript/Node.js
   - Python
   - PHP
   - Java
   - HTML/CSS

4. **User-Friendly Interface**
   - Clean, cybersecurity-themed design
   - Real-time vulnerability scanning
   - Detailed reporting with severity levels

## OWASP Top 10 Coverage

The analyzer detects vulnerabilities related to:

1. **A01:2021 - Broken Access Control**
2. **A02:2021 - Cryptographic Failures**
3. **A03:2021 - Injection**
4. **A04:2021 - Insecure Design**
5. **A05:2021 - Security Misconfiguration**
6. **A06:2021 - Vulnerable and Outdated Components**
7. **A07:2021 - Identification and Authentication Failures**
8. **A08:2021 - Software and Data Integrity Failures**
9. **A09:2021 - Security Logging and Monitoring Failures**
10. **A10:2021 - Server-Side Request Forgery**

## Installation

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. No additional software installation required

## Usage

1. **Code Input**
   - Paste your code directly into the text area
   - Or upload a code file using the "Upload Code File" button

2. **Scan Options**
   - Select the programming language of your code
   - Choose vulnerability severity level to display
   - Enable/disable auto-patch suggestions

3. **Run Analysis**
   - Click the "Scan Code" button
   - View the vulnerability report
   - Review suggested fixes

4. **Review Results**
   - Examine the vulnerability summary
   - Review each identified issue
   - Apply auto-patch suggestions (simulated)

## Supported Vulnerabilities

### Injection (A03:2021)
- SQL Injection
- Command Injection
- LDAP Injection
- OS Command Injection

### Broken Authentication (A07:2021)
- Weak password validation
- Hardcoded credentials
- Session management issues

### Sensitive Data Exposure (A02:2021)
- Weak cryptographic algorithms
- Hardcoded secrets
- Insecure data transmission

### XML External Entities (XXE) (A04:2021)
- External entity processing
- Document type definition vulnerabilities

### Broken Access Control (A01:2021)
- Insecure direct object references
- Missing function level access control
- CSRF vulnerabilities

### Security Misconfiguration (A05:2021)
- Default configurations
- Incomplete configurations
- Verbose error messages

### Cross-Site Scripting (XSS) (A03:2021)
- Reflected XSS
- Stored XSS
- DOM-based XSS

### Insecure Deserialization (A08:2021)
- Unsafe object deserialization
- Remote code execution risks

### Using Components with Known Vulnerabilities (A06:2021)
- Outdated libraries
- Unpatched frameworks
- Vulnerable dependencies

### Insufficient Logging & Monitoring (A09:2021)
- Missing audit trails
- Insufficient monitoring
- Poor incident response

## Auto-Patch Examples

The analyzer provides code examples for fixing common vulnerabilities:

### SQL Injection Fix
```javascript
// Vulnerable code
var query = "SELECT * FROM users WHERE id = " + userId;

// Secure code
const query = "SELECT * FROM users WHERE id = ?";
connection.execute(query, [userId]);
```

### XSS Prevention
```javascript
// Vulnerable code
document.getElementById("output").innerHTML = userInput;

// Secure code
document.getElementById("output").textContent = userInput;
```

### CSRF Protection
```javascript
// Vulnerable code
fetch('/transfer', { method: 'POST', body: JSON.stringify(data) });

// Secure code
const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
fetch('/transfer', { 
  method: 'POST', 
  headers: { 'X-CSRF-Token': csrfToken },
  body: JSON.stringify(data) 
});
```

## Technical Details

### Frontend Components

- **HTML5**: Structure and layout
- **CSS3**: Styling with cybersecurity theme
- **Vanilla JavaScript**: Core analysis functionality

### Analysis Engine

The analyzer uses pattern matching and static analysis techniques:
- Regular expressions for vulnerability detection
- Context-aware analysis
- Severity classification
- Auto-patch suggestion generation

### Supported File Types

- JavaScript (.js)
- Python (.py)
- PHP (.php)
- Java (.java)
- HTML (.html)
- CSS (.css)

## Browser Compatibility

Works on all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Security Considerations

This tool:
- Runs entirely in the browser
- Does not transmit code to any server
- Processes data locally
- Maintains user privacy

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This tool is provided for educational and security auditing purposes only.

## Disclaimer

This tool is designed to help identify potential security vulnerabilities in code. It is not a substitute for comprehensive security testing and should be used as part of a broader security strategy. Always verify suggested fixes and consult with security professionals for critical applications.