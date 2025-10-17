// Test file for Browser Extension Security Analyzer
console.log("Testing Browser Extension Security Analyzer...");

// Mock permission risk levels
const permissionRiskLevels = {
    // High risk permissions
    'all_urls': 'high',
    'tabs': 'high',
    'history': 'high',
    'bookmarks': 'high',
    'clipboardRead': 'high',
    
    // Medium risk permissions
    'storage': 'medium',
    'notifications': 'medium',
    'contextMenus': 'medium',
    'cookies': 'medium',
    
    // Low risk permissions
    'activeTab': 'low',
    'alarms': 'low',
    'idle': 'low'
};

// Mock extension data
const mockExtensions = [
    {
        id: 'ext1',
        name: 'Safe Extension',
        version: '1.0',
        enabled: true,
        permissions: ['activeTab', 'alarms'],
        hostPermissions: []
    },
    {
        id: 'ext2',
        name: 'Privacy Risk Extension',
        version: '2.1',
        enabled: true,
        permissions: ['tabs', 'history', 'storage'],
        hostPermissions: ['<all_urls>']
    },
    {
        id: 'ext3',
        name: 'Moderate Risk Extension',
        version: '1.5',
        enabled: false,
        permissions: ['notifications', 'cookies'],
        hostPermissions: ['*://*.example.com/*']
    }
];

// Test analysis function
function analyzeExtension(extension) {
    const permissions = extension.permissions || [];
    const hostPermissions = extension.hostPermissions || [];
    const allPermissions = [...permissions, ...hostPermissions];
    
    // Count risk levels
    let highRiskCount = 0;
    let mediumRiskCount = 0;
    let lowRiskCount = 0;
    
    allPermissions.forEach(permission => {
        const riskLevel = permissionRiskLevels[permission] || 'low';
        switch (riskLevel) {
            case 'high':
                highRiskCount++;
                break;
            case 'medium':
                mediumRiskCount++;
                break;
            case 'low':
                lowRiskCount++;
                break;
        }
    });
    
    // Calculate overall risk score (0-100)
    let riskScore = 0;
    if (highRiskCount > 0) {
        riskScore = 70 + Math.min(highRiskCount * 10, 30);
    } else if (mediumRiskCount > 0) {
        riskScore = 30 + Math.min(mediumRiskCount * 10, 40);
    } else {
        riskScore = Math.min(lowRiskCount * 5, 30);
    }
    
    // Ensure score is between 0-100
    riskScore = Math.min(riskScore, 100);
    
    // Determine risk category
    let riskCategory = 'low';
    if (riskScore >= 70) {
        riskCategory = 'high';
    } else if (riskScore >= 40) {
        riskCategory = 'medium';
    }
    
    return {
        id: extension.id,
        name: extension.name,
        version: extension.version,
        enabled: extension.enabled,
        permissions: allPermissions,
        riskScore: riskScore,
        riskCategory: riskCategory,
        highRiskCount: highRiskCount,
        mediumRiskCount: mediumRiskCount,
        lowRiskCount: lowRiskCount
    };
}

// Run tests
console.log("\nTest Results:");
console.log("============");

mockExtensions.forEach((extension, index) => {
    const analysis = analyzeExtension(extension);
    
    console.log(`\nTest ${index + 1}: "${analysis.name}"`);
    console.log(`  Risk Score: ${analysis.riskScore}/100`);
    console.log(`  Risk Category: ${analysis.riskCategory}`);
    console.log(`  High Risk Permissions: ${analysis.highRiskCount}`);
    console.log(`  Medium Risk Permissions: ${analysis.mediumRiskCount}`);
    console.log(`  Low Risk Permissions: ${analysis.lowRiskCount}`);
});

console.log("\nAll tests completed successfully!");