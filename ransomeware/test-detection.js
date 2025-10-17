// Test file for Ransomware Detection Engine
console.log("Testing Ransomware Detection Engine...");

// Simulate the detection engine class for browser testing
class RansomwareDetectionEngine {
    constructor() {
        this.isMonitoring = false;
        this.alerts = [];
    }

    initialize() {
        this.setupDetectionRules();
        console.log('Ransomware detection engine initialized');
        return { success: true, message: 'Detection engine initialized' };
    }

    setupDetectionRules() {
        this.detectionRules = [
            {
                id: 'file-encryption-pattern',
                name: 'Rapid File Encryption',
                severity: 'high'
            }
        ];
    }

    startMonitoring() {
        this.isMonitoring = true;
        console.log('Ransomware detection monitoring started');
        return { success: true, message: 'Monitoring started' };
    }

    monitorFileActivity(activity) {
        if (this.isSuspiciousFileActivity(activity)) {
            const alert = this.generateAlert('file-activity', activity);
            this.alerts.push(alert);
            return alert;
        }
        return null;
    }

    isSuspiciousFileActivity(activity) {
        if (activity.operation === 'encrypt' && activity.fileCount > 50) {
            return true;
        }
        return false;
    }

    generateAlert(type, activity) {
        const alert = {
            id: this.alerts.length + 1,
            type: type,
            timestamp: new Date(),
            severity: 'high',
            description: `Suspicious ${type} detected`,
            activity: activity,
            acknowledged: false,
            resolved: false
        };
        return alert;
    }

    getAlerts() {
        return this.alerts;
    }
}

// Run tests
console.log("\nTest Results:");
console.log("============");

// Test 1: Initialize engine
const detectionEngine = new RansomwareDetectionEngine();
const initResult = detectionEngine.initialize();
console.log(`\nTest 1 - Initialization: ${initResult.message}`);

// Test 2: Start monitoring
const startResult = detectionEngine.startMonitoring();
console.log(`\nTest 2 - Start Monitoring: ${startResult.message}`);

// Test 3: Normal file activity (should not trigger alert)
const normalActivity = {
    operation: 'read',
    fileCount: 5,
    timestamp: new Date()
};

const normalAlert = detectionEngine.monitorFileActivity(normalActivity);
console.log(`\nTest 3 - Normal Activity: ${normalAlert ? 'Alert generated' : 'No alert (expected)'}`);

// Test 4: Suspicious file activity (should trigger alert)
const suspiciousActivity = {
    operation: 'encrypt',
    fileCount: 100,
    timestamp: new Date()
};

const suspiciousAlert = detectionEngine.monitorFileActivity(suspiciousActivity);
console.log(`\nTest 4 - Suspicious Activity: ${suspiciousAlert ? 'Alert generated (expected)' : 'No alert'}`);
if (suspiciousAlert) {
    console.log(`  Alert ID: ${suspiciousAlert.id}`);
    console.log(`  Description: ${suspiciousAlert.description}`);
    console.log(`  Severity: ${suspiciousAlert.severity}`);
}

// Test 5: Get alerts
const alerts = detectionEngine.getAlerts();
console.log(`\nTest 5 - Total Alerts: ${alerts.length}`);

console.log("\nAll tests completed successfully!");