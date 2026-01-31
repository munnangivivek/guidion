// Type definitions for Guidion application

export interface IdeaFormData {
    title: string;
    description: string;
    problem: string;
    targetUser: string;
    competitors: string; // Will be parsed into array
    motivation: string;
}

// Enhanced validation result with detailed feedback
export interface ValidationResult {
    score: number; // 0-100
    label: 'Weak' | 'Moderate' | 'Strong';
    explanation: string;
    suggestions: string[];
}

// Complete validation results for all categories
export interface ValidationResults {
    problemClarity: ValidationResult;
    targetUserStrength: ValidationResult;
    marketSaturation: ValidationResult & { competitorCount: number };
    riskLevel: ValidationResult;
    differentiation: ValidationResult;
    overallScore: number; // Weighted average
}

// Legacy type for backward compatibility
export interface ValidationScores {
    problemClarity: number;
    targetUserStrength: number;
    marketSaturation: 'Low' | 'Medium' | 'High';
    riskLevel: 'Low' | 'Medium' | 'High';
    differentiation: number;
}

export interface Competitor {
    name: string;
    strengths: string[];
    gaps: string[];
}

export interface ActionItem {
    day: number;
    title: string;
    description: string;
    completed: boolean;
}
