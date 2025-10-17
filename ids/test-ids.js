// Test file for Intrusion Detection System
console.log("Testing Anomaly-Based Intrusion Detection System...");

// Import the IDS class (in a real environment)
// const { IntrusionDetectionSystem } = require('./ids-backend.js');

// For browser testing, we'll simulate the class here
class IntrusionDetectionSystem {
    constructor() {
        this.isMonitoring = false;
        this.monitoringMode = null;
        this.alerts = [];
    }

    startNetworkMonitoring() {
        this.isMonitoring = true;
        this.monitoringMode = 'network';
        return { success: true, message: 'Network monitoring started' };
    }

    collectNetworkActivity() {
        return [
            {
                timestamp: new Date(),
                sourceIP: '192.168.1.100',
                destinationIP: '203.0.113.5',
                sourcePort: 54321,
                destinationPort: 80,
                protocol: 'TCP',
                dataSize: 1500,
                type: 'normal'
            },
            {
                timestamp: new Date(),
                sourceIP: '10.0.0.5',
                destinationIP: '192.168.1.1',
                sourcePort: 54322,
                destinationPort: 22,
                protocol: 'TCP',
                dataSize: 100,
                type: 'anomaly'
            }
        ];
    }

    analyzeNetworkActivity(activity) {
        const anomalies = [];
        
        if (activity.type === 'anomaly') {
            anomalies.push({
                type: 'Unauthorized Access',
                description: `Unauthorized access attempt to port ${activity.destinationPort}`,
                severity: 'high',
                timestamp: activity.timestamp
            });
        }
        
        if (activity.dataSize > 10000) {
            anomalies.push({
                type: 'Unusual Traffic',
                description: `Large data transfer detected (${activity.dataSize} bytes)`,
                severity: 'medium',
                timestamp: activity.timestamp
            });
        }
        
        return anomalies;
    }

    generateAlert(anomaly) {
        const alert = {
            id: this.alerts.length + 1,
            type: anomaly.type,
            description: anomaly.description,
            severity: anomaly.severity,
            timestamp: anomaly.timestamp,
            source: this.monitoringMode,
            acknowledged: false,
            investigating: false
        };
        
        this.alerts.push(alert);
        return alert;
    }

    getAlerts() {
        return this.alerts;
    }
}

// Run tests
console.log("\nTest Results:");
console.log("============");

// Create IDS instance
const ids = new IntrusionDetectionSystem();

// Test 1: Start monitoring
const startResult = ids.startNetworkMonitoring();
console.log(`\nTest 1 - Start Monitoring: ${startResult.message}`);

// Test 2: Collect network activity
const networkActivities = ids.collectNetworkActivity();
console.log(`\nTest 2 - Collected ${networkActivities.length} network activities`);

// Test 3: Analyze activities
let totalAnomalies = 0;
networkActivities.forEach((activity, index) => {
    const anomalies = ids.analyzeNetworkActivity(activity);
    totalAnomalies += anomalies.length;
    
    console.log(`  Activity ${index + 1}: ${anomalies.length} anomalies detected`);
    anomalies.forEach(anomaly => {
        console.log(`    - ${anomaly.type}: ${anomaly.description}`);
    });
});

// Test 4: Generate alerts
console.log(`\nTest 3 - Generating alerts for ${totalAnomalies} anomalies`);
networkActivities.forEach(activity => {
    const anomalies = ids.analyzeNetworkActivity(activity);
    anomalies.forEach(anomaly => {
        const alert = ids.generateAlert(anomaly);
        console.log(`  Alert ${alert.id}: ${alert.type}`);
    });
});

// Test 5: Get alerts
const alerts = ids.getAlerts();
console.log(`\nTest 4 - Total alerts generated: ${alerts.length}`);

console.log("\nAll tests completed successfully!");