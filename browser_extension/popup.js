// Browser Extension Security Analyzer JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const analyzeExtensionsBtn = document.getElementById('analyzeExtensionsBtn');
    const resultContainer = document.getElementById('resultContainer');
    const ratingBar = document.getElementById('ratingBar');
    const ratingText = document.getElementById('ratingText');
    const extensionList = document.getElementById('extensionList');
    
    const totalExtensions = document.getElementById('totalExtensions');
    const highRisk = document.getElementById('highRisk');
    const mediumRisk = document.getElementById('mediumRisk');
    const lowRisk = document.getElementById('lowRisk');

    // Event listener for analyze button
    analyzeExtensionsBtn.addEventListener('click', analyzeInstalledExtensions);

    // Permission risk levels
    const permissionRiskLevels = {
        // High risk permissions
        'all_urls': 'high',
        'tabs': 'high',
        'history': 'high',
        'bookmarks': 'high',
        'clipboardRead': 'high',
        'clipboardWrite': 'high',
        'declarativeNetRequest': 'high',
        'downloads': 'high',
        'geolocation': 'high',
        'identity': 'high',
        'nativeMessaging': 'high',
        'privacy': 'high',
        'proxy': 'high',
        'webNavigation': 'high',
        
        // Medium risk permissions
        'storage': 'medium',
        'notifications': 'medium',
        'contextMenus': 'medium',
        'cookies': 'medium',
        'downloads.open': 'medium',
        'management': 'medium',
        'system.cpu': 'medium',
        'system.memory': 'medium',
        'system.storage': 'medium',
        
        // Low risk permissions
        'activeTab': 'low',
        'alarms': 'low',
        'idle': 'low',
        'scripting': 'low',
        'storage': 'low',
        'unlimitedStorage': 'low'
    };

    // Analyze installed extensions
    async function analyzeInstalledExtensions() {
        try {
            // Show loading state
            analyzeExtensionsBtn.textContent = 'Analyzing...';
            analyzeExtensionsBtn.disabled = true;
            
            // Get all installed extensions
            const extensions = await chrome.management.getAll();
            
            // Filter out our own extension
            const userExtensions = extensions.filter(ext => 
                ext.id !== chrome.runtime.id && 
                ext.type === 'extension'
            );
            
            // Analyze each extension
            const analysisResults = userExtensions.map(extension => analyzeExtension(extension));
            
            // Display results
            displayAnalysisResults(analysisResults);
            
            // Restore button
            analyzeExtensionsBtn.textContent = 'Analyze Installed Extensions';
            analyzeExtensionsBtn.disabled = false;
        } catch (error) {
            console.error('Error analyzing extensions:', error);
            alert('Error analyzing extensions. Please check console for details.');
            analyzeExtensionsBtn.textContent = 'Analyze Installed Extensions';
            analyzeExtensionsBtn.disabled = false;
        }
    }

    // Analyze a single extension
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

    // Display analysis results
    function displayAnalysisResults(results) {
        // Update summary stats
        totalExtensions.textContent = results.length;
        
        const highRiskCount = results.filter(r => r.riskCategory === 'high').length;
        const mediumRiskCount = results.filter(r => r.riskCategory === 'medium').length;
        const lowRiskCount = results.filter(r => r.riskCategory === 'low').length;
        
        highRisk.textContent = highRiskCount;
        mediumRisk.textContent = mediumRiskCount;
        lowRisk.textContent = lowRiskCount;
        
        // Calculate overall security rating (inverted - higher score = better security)
        const avgRiskScore = results.reduce((sum, r) => sum + r.riskScore, 0) / (results.length || 1);
        const securityRating = 100 - avgRiskScore;
        
        // Update rating meter
        ratingText.textContent = getRatingText(securityRating);
        ratingBar.style.width = securityRating + '%';
        ratingBar.className = 'rating-bar ' + getRatingClass(securityRating);
        
        // Display detailed results
        extensionList.innerHTML = '';
        results.forEach(result => {
            const extensionElement = createExtensionElement(result);
            extensionList.appendChild(extensionElement);
        });
        
        // Show results
        resultContainer.style.display = 'block';
    }

    // Create extension element for display
    function createExtensionElement(extension) {
        const div = document.createElement('div');
        div.className = 'extension-item ' + extension.riskCategory + '-risk';
        
        const riskLabel = extension.riskCategory.charAt(0).toUpperCase() + extension.riskCategory.slice(1) + ' Risk';
        
        div.innerHTML = `
            <div class="extension-header">
                <h4>${extension.name}</h4>
                <span class="risk-badge ${extension.riskCategory}-risk">${riskLabel}</span>
            </div>
            <div class="extension-details">
                <p><strong>Version:</strong> ${extension.version}</p>
                <p><strong>Status:</strong> ${extension.enabled ? 'Enabled' : 'Disabled'}</p>
                <p><strong>Risk Score:</strong> ${Math.round(extension.riskScore)}/100</p>
                <div class="permission-summary">
                    <span class="high-risk-count">${extension.highRiskCount} High</span>
                    <span class="medium-risk-count">${extension.mediumRiskCount} Medium</span>
                    <span class="low-risk-count">${extension.lowRiskCount} Low</span>
                </div>
                <div class="permissions-list">
                    <strong>Permissions:</strong>
                    <ul>
                        ${extension.permissions.map(p => `<li>${p}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        return div;
    }

    // Get rating text based on score
    function getRatingText(score) {
        if (score >= 80) return 'Excellent - Very Secure';
        if (score >= 60) return 'Good - Moderately Secure';
        if (score >= 40) return 'Fair - Some Risks Detected';
        if (score >= 20) return 'Poor - Significant Risks';
        return 'Very Poor - High Security Risk';
    }

    // Get rating class based on score
    function getRatingClass(score) {
        if (score >= 80) return 'excellent';
        if (score >= 60) return 'good';
        if (score >= 40) return 'fair';
        if (score >= 20) return 'poor';
        return 'very-poor';
    }
});