// Theft Detection System - ML-based anomaly detection
// This system identifies suspicious patterns that might indicate theft or fraud

import type { Order, InventoryItem, Product } from './types';

export interface SuspiciousPattern {
  id: string;
  type: 'bulk_purchase' | 'stock_mismatch' | 'unusual_spike' | 'staff_behavior' | 'time_pattern';
  severity: 'low' | 'medium' | 'high' | 'critical';
  riskScore: number; // 0-100
  title: string;
  description: string;
  evidence: string[];
  affectedProducts?: string[];
  affectedCustomer?: string;
  timestamp: Date;
  recommendations: string[];
}

export interface TheftDetectionConfig {
  bulkPurchaseThreshold: number; // units
  stockMismatchThreshold: number; // percentage
  salesSpikeThreshold: number; // percentage
  timeWindowDays: number;
  enableStaffBehaviorTracking: boolean;
}

const defaultConfig: TheftDetectionConfig = {
  bulkPurchaseThreshold: 50,
  stockMismatchThreshold: 10,
  salesSpikeThreshold: 300,
  timeWindowDays: 7,
  enableStaffBehaviorTracking: true,
};

/**
 * Detect bulk purchases that might indicate reselling
 */
export function detectBulkPurchases(
  order: Order,
  config: TheftDetectionConfig = defaultConfig
): SuspiciousPattern | null {
  const totalUnits = order.items.reduce((sum, item) => sum + item.quantity, 0);

  if (totalUnits > config.bulkPurchaseThreshold) {
    return {
      id: `bulk-${order.id}`,
      type: 'bulk_purchase',
      severity: totalUnits > config.bulkPurchaseThreshold * 2 ? 'critical' : 'high',
      riskScore: Math.min(100, (totalUnits / config.bulkPurchaseThreshold) * 50),
      title: 'Bulk Purchase Alert',
      description: `Customer attempted to purchase ${totalUnits} units in a single order`,
      evidence: [
        `Total units: ${totalUnits}`,
        `Threshold: ${config.bulkPurchaseThreshold}`,
        `Customer: ${order.customerId}`,
      ],
      affectedProducts: order.items.map(item => item.productId),
      affectedCustomer: order.customerId,
      timestamp: new Date(order.createdAt),
      recommendations: [
        'Verify customer identity and delivery address',
        'Check if customer has business license',
        'Review customer purchase history for patterns',
        'Consider requiring special approval for bulk orders',
      ],
    };
  }

  return null;
}

/**
 * Detect stock mismatches between sales and inventory
 */
export function detectStockMismatches(
  productId: string,
  soldUnits: number,
  remainingStock: number,
  expectedStock: number,
  config: TheftDetectionConfig = defaultConfig
): SuspiciousPattern | null {
  const expectedRemaining = expectedStock - soldUnits;
  const discrepancy = expectedRemaining - remainingStock;
  const discrepancyPercent = Math.abs(discrepancy / expectedRemaining) * 100;

  if (discrepancyPercent > config.stockMismatchThreshold) {
    return {
      id: `mismatch-${productId}-${Date.now()}`,
      type: 'stock_mismatch',
      severity:
        discrepancyPercent > config.stockMismatchThreshold * 3 ? 'critical' : 'high',
      riskScore: Math.min(100, discrepancyPercent),
      title: 'Stock Mismatch Detected',
      description: `Inventory discrepancy of ${discrepancyPercent.toFixed(1)}% for product ${productId}`,
      evidence: [
        `Expected remaining: ${expectedRemaining} units`,
        `Actual remaining: ${remainingStock} units`,
        `Difference: ${discrepancy} units`,
        `Discrepancy %: ${discrepancyPercent.toFixed(1)}%`,
      ],
      affectedProducts: [productId],
      timestamp: new Date(),
      recommendations: [
        'Conduct physical inventory count',
        'Review warehouse access logs',
        'Audit staff time cards during discrepancy period',
        'Check security camera footage',
        'Review damage/waste reports',
      ],
    };
  }

  return null;
}

/**
 * Detect unusual sales spikes
 */
export function detectUnusualSpikes(
  productId: string,
  productName: string,
  currentSales: number,
  averageSales: number,
  config: TheftDetectionConfig = defaultConfig
): SuspiciousPattern | null {
  if (averageSales === 0) return null;

  const spikePercent = ((currentSales - averageSales) / averageSales) * 100;

  if (spikePercent > config.salesSpikeThreshold) {
    const severity =
      spikePercent > config.salesSpikeThreshold * 2 ? 'critical' : 'high';

    return {
      id: `spike-${productId}-${Date.now()}`,
      type: 'unusual_spike',
      severity,
      riskScore: Math.min(100, (spikePercent / (config.salesSpikeThreshold * 2)) * 100),
      title: 'Unusual Sales Spike',
      description: `Sales of ${productName} increased ${spikePercent.toFixed(0)}% compared to average`,
      evidence: [
        `Current period sales: ${currentSales} units`,
        `Average sales: ${averageSales.toFixed(0)} units`,
        `Spike: ${spikePercent.toFixed(0)}%`,
        `Time window: ${config.timeWindowDays} days`,
      ],
      affectedProducts: [productId],
      timestamp: new Date(),
      recommendations: [
        severity === 'critical'
          ? 'Immediately verify legitimacy of bulk orders'
          : 'Monitor for continued spike pattern',
        'Check if there was a promotion or marketing campaign',
        'Review if competitor activity affected demand',
        'Verify with supplier if product shortage elsewhere',
        'Cross-reference with customer orders',
      ],
    };
  }

  return null;
}

/**
 * Detect suspicious staff behavior patterns
 */
export interface StaffBehaviorData {
  staffId: string;
  staffName: string;
  shiftsWorked: number;
  ordersProcessed: number;
  itemsProcessed: number;
  discrepancies: number;
  returnsRequested: number;
  avgTimePerOrder: number; // seconds
}

export function detectStaffBehavior(
  staffData: StaffBehaviorData,
  teamAverage: StaffBehaviorData
): SuspiciousPattern | null {
  const issues: string[] = [];
  let riskScore = 0;

  // High discrepancy rate compared to team
  const discrepancyRatio = staffData.discrepancies / staffData.ordersProcessed;
  const teamDiscrepancyRatio = teamAverage.discrepancies / teamAverage.ordersProcessed;

  if (discrepancyRatio > teamDiscrepancyRatio * 2) {
    issues.push(
      `Discrepancy rate ${(discrepancyRatio * 100).toFixed(1)}% vs team ${(teamDiscrepancyRatio * 100).toFixed(1)}%`
    );
    riskScore += 30;
  }

  // Abnormally fast processing time (rushing = carelessness/theft)
  if (staffData.avgTimePerOrder < teamAverage.avgTimePerOrder * 0.5) {
    issues.push(
      `Processing time ${staffData.avgTimePerOrder.toFixed(0)}s vs team average ${teamAverage.avgTimePerOrder.toFixed(0)}s`
    );
    riskScore += 20;
  }

  // High return/refund requests
  const returnRate = staffData.returnsRequested / staffData.ordersProcessed;
  const teamReturnRate = teamAverage.returnsRequested / teamAverage.ordersProcessed;

  if (returnRate > teamReturnRate * 2) {
    issues.push(
      `Return rate ${(returnRate * 100).toFixed(1)}% vs team ${(teamReturnRate * 100).toFixed(1)}%`
    );
    riskScore += 25;
  }

  if (issues.length > 0 && riskScore > 30) {
    return {
      id: `staff-${staffData.staffId}-${Date.now()}`,
      type: 'staff_behavior',
      severity:
        riskScore > 70 ? 'critical' : riskScore > 50 ? 'high' : 'medium',
      riskScore: Math.min(100, riskScore),
      title: 'Suspicious Staff Behavior',
      description: `Staff member ${staffData.staffName} showing unusual patterns`,
      evidence: issues,
      timestamp: new Date(),
      recommendations: [
        'Review staff member transactions in detail',
        'Schedule one-on-one meeting to discuss patterns',
        'Increase supervision/camera monitoring',
        'Provide additional training if performance issue',
        'Cross-check inventory for period when staff was working',
      ],
    };
  }

  return null;
}

/**
 * Detect suspicious time patterns (theft during specific hours/days)
 */
export interface TimePatternData {
  hour: number;
  discrepancies: number;
  totalTransactions: number;
}

export function detectTimePatterns(
  patterns: TimePatternData[],
  threshold: number = 0.15 // 15% discrepancy rate
): SuspiciousPattern | null {
  const suspiciousHours = patterns.filter(p => {
    const discrepancyRate = p.discrepancies / p.totalTransactions;
    return discrepancyRate > threshold;
  });

  if (suspiciousHours.length > 0) {
    const hours = suspiciousHours.map(p => `${p.hour}:00`).join(', ');

    return {
      id: `time-${Date.now()}`,
      type: 'time_pattern',
      severity:
        suspiciousHours.length >= 3 ? 'high' : 'medium',
      riskScore: Math.min(100, (suspiciousHours.length / patterns.length) * 100),
      title: 'Suspicious Time Pattern',
      description: `High discrepancy rates during specific hours: ${hours}`,
      evidence: suspiciousHours.map(
        p =>
          `${p.hour}:00 - ${p.discrepancies} discrepancies of ${p.totalTransactions} transactions (${(
            (p.discrepancies / p.totalTransactions) *
            100
          ).toFixed(1)}%)`
      ),
      timestamp: new Date(),
      recommendations: [
        'Increase surveillance during these hours',
        'Assign trusted staff to these time slots',
        'Conduct surprise inventory checks during these hours',
        'Review access logs for unauthorized personnel',
        'Correlate with staff schedules',
      ],
    };
  }

  return null;
}

/**
 * Calculate overall risk score based on multiple patterns
 */
export function calculateOverallRiskScore(
  patterns: SuspiciousPattern[]
): number {
  if (patterns.length === 0) return 0;

  const weights = {
    critical: 1.0,
    high: 0.7,
    medium: 0.4,
    low: 0.2,
  };

  const totalScore = patterns.reduce((sum, pattern) => {
    const weight = weights[pattern.severity];
    return sum + pattern.riskScore * weight;
  }, 0);

  return Math.min(100, totalScore / patterns.length);
}

/**
 * Generate comprehensive theft detection report
 */
export interface TheftDetectionReport {
  timestamp: Date;
  pharmacyId: string;
  totalPatternsDetected: number;
  criticalPatterns: SuspiciousPattern[];
  highPatterns: SuspiciousPattern[];
  overallRiskScore: number;
  recommendation: string;
  nextActions: string[];
}

export function generateReport(
  pharmacyId: string,
  patterns: SuspiciousPattern[]
): TheftDetectionReport {
  const criticalPatterns = patterns.filter(p => p.severity === 'critical');
  const highPatterns = patterns.filter(p => p.severity === 'high');
  const overallRiskScore = calculateOverallRiskScore(patterns);

  let recommendation = 'Low risk - Continue regular monitoring';
  let nextActions: string[] = [];

  if (overallRiskScore > 70) {
    recommendation =
      'CRITICAL RISK - Immediate investigation required. Potential systematic theft detected.';
    nextActions = [
      'Conduct emergency physical inventory audit',
      'Review all security footage for past 30 days',
      'Interview all staff members',
      'Engage law enforcement if theft confirmed',
    ];
  } else if (overallRiskScore > 50) {
    recommendation =
      'HIGH RISK - Significant suspicious activity detected. Requires prompt investigation.';
    nextActions = [
      'Conduct detailed inventory audit',
      'Increase surveillance and monitoring',
      'Review affected transactions',
      'Implement temporary control measures',
    ];
  } else if (overallRiskScore > 30) {
    recommendation =
      'MEDIUM RISK - Several warning signs detected. Monitor closely and follow up.';
    nextActions = [
      'Schedule staff retraining on procedures',
      'Review inventory controls',
      'Increase spot checks',
      'Monitor for pattern continuation',
    ];
  }

  return {
    timestamp: new Date(),
    pharmacyId,
    totalPatternsDetected: patterns.length,
    criticalPatterns,
    highPatterns,
    overallRiskScore,
    recommendation,
    nextActions,
  };
}
