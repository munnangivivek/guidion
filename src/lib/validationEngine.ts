import { IdeaFormData, ValidationResult, ValidationResults } from '../types';

/**
 * TRANSPARENT VALIDATION ENGINE FOR GUIDION
 * 
 * This is a rule-based validation system that evaluates startup ideas
 * based on clear, explainable criteria. NO AI, NO randomness, NO black boxes.
 * 
 * PHILOSOPHY:
 * - Scores should feel fair and encourage iteration
 * - Every score comes with an explanation and suggestions
 * - Logic is transparent and modifiable by designers/founders
 * - Focus on helping founders improve, not judging them
 * 
 * SCORING APPROACH:
 * Each metric is scored 0-100 with three bands:
 * - 0-49: Weak (needs significant work)
 * - 50-74: Moderate (decent start, can improve)
 * - 75-100: Strong (well-defined)
 */

// ==================== UTILITY FUNCTIONS ====================

/**
 * Parse competitor input into array
 * Handles comma-separated, newline-separated, or "and" separated lists
 */
function parseCompetitors(competitorsText: string): string[] {
    if (!competitorsText.trim()) return [];

    return competitorsText
        .split(/[,\n]|(?:\s+and\s+)/i) // Split by comma, newline, or " and "
        .map(c => c.trim())
        .filter(c => c.length > 0);
}

/**
 * Count meaningful words (excludes common filler words)
 */
function countMeaningfulWords(text: string): number {
    const fillerWords = new Set([
        'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
        'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
        'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
        'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those'
    ]);

    const words = text.toLowerCase()
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter(w => w.length > 0);

    return words.filter(w => !fillerWords.has(w)).length;
}

/**
 * Check if text contains specific keywords/patterns
 */
function containsKeywords(text: string, keywords: string[]): boolean {
    const lowerText = text.toLowerCase();
    return keywords.some(keyword => lowerText.includes(keyword.toLowerCase()));
}

/**
 * Convert score to label
 */
function getScoreLabel(score: number): 'Weak' | 'Moderate' | 'Strong' {
    if (score >= 75) return 'Strong';
    if (score >= 50) return 'Moderate';
    return 'Weak';
}

// ==================== SCORING FUNCTIONS ====================

/**
 * 1. PROBLEM CLARITY SCORE
 * 
 * Evaluates how well-defined the problem is.
 * 
 * RULES:
 * - Minimum 30 words for decent clarity
 * - Mention of WHO has the problem
 * - Mention of WHY it's a problem (pain, cost, time, etc.)
 * - Specific details vs vague statements
 */
export function scoreProblemClarity(problem: string): ValidationResult {
    let score = 0;
    const suggestions: string[] = [];

    const charCount = problem.trim().length;

    // Base score from length and detail (0-40 points)
    if (charCount < 100) {
        score += Math.min(20, charCount / 5);
        suggestions.push('Add more detail about the problem (aim for 150+ characters)');
    } else if (charCount < 200) {
        score += 20 + Math.min(20, (charCount - 100) / 5);
    } else {
        score += 40;
    }

    // WHO: Mentions specific user group (0-20 points)
    const whoKeywords = [
        'founders', 'developers', 'designers', 'students', 'professionals',
        'businesses', 'teams', 'users', 'people who', 'individuals', 'companies',
        'entrepreneurs', 'freelancers', 'creators', 'makers'
    ];

    if (containsKeywords(problem, whoKeywords)) {
        score += 20;
    } else {
        suggestions.push('Specify WHO experiences this problem (e.g., "indie hackers", "busy parents")');
    }

    // WHY: Mentions pain point or impact (0-20 points)
    const whyKeywords = [
        'waste', 'slow', 'expensive', 'difficult', 'frustrating', 'time-consuming',
        'complicated', 'inefficient', 'costly', 'struggle', 'miss', 'lose',
        'painful', 'annoying', 'challenging', 'hard to', 'cant', "can't", 'unable'
    ];

    if (containsKeywords(problem, whyKeywords)) {
        score += 20;
    } else {
        suggestions.push('Explain WHY this is a problem (cost, time wasted, frustration, etc.)');
    }

    // SPECIFICITY: Concrete examples or metrics (0-20 points)
    const hasNumbers = /\d+/.test(problem);
    const hasExamples = containsKeywords(problem, [
        'for example', 'such as', 'like', 'including', 'because', 'results in'
    ]);

    if (hasNumbers && hasExamples) {
        score += 20;
    } else if (hasNumbers || hasExamples) {
        score += 10;
        suggestions.push('Add concrete examples or metrics to make the problem more tangible');
    } else {
        suggestions.push('Include specific examples or data about the problem');
    }

    // Cap at 100
    score = Math.min(100, score);

    // Generate explanation
    let explanation = '';
    if (score >= 75) {
        explanation = 'Your problem statement is clear and well-defined. You\'ve identified who faces this problem, why it matters, and provided specific details.';
    } else if (score >= 50) {
        explanation = 'You have a decent problem statement, but it could be more specific. Adding more context about who experiences this and why it\'s painful would strengthen it.';
    } else {
        explanation = 'Your problem statement needs more clarity. Strong problem statements identify WHO has the problem, WHY it matters, and provide specific examples.';
    }

    return {
        score,
        label: getScoreLabel(score),
        explanation,
        suggestions: suggestions.length > 0 ? suggestions : ['Your problem clarity is strong! Consider adding even more specificity if possible.']
    };
}

/**
 * 2. TARGET USER STRENGTH
 * 
 * Evaluates how specific and well-defined the target user is.
 * 
 * RULES:
 * - Avoid vague users ("everyone", "people", "users")
 * - Reward niche and specific segments
 * - Look for demographics, behaviors, or characteristics
 */
export function scoreTargetUserStrength(targetUser: string): ValidationResult {
    let score = 0;
    const suggestions: string[] = [];

    const charCount = targetUser.trim().length;

    // Base score from length (0-30 points)
    if (charCount < 50) {
        score += charCount / 2;
        suggestions.push('Add more details about your target user (aim for 100+ characters)');
    } else if (charCount < 150) {
        score += 25 + ((charCount - 50) / 10);
    } else {
        score += 30;
    }

    // PENALTY: Vague terms (-30 points each)
    const vagueTerms = ['everyone', 'anyone', 'people', 'all users', 'general public'];
    const hasVagueTerm = vagueTerms.some(term =>
        targetUser.toLowerCase().includes(term)
    );

    if (hasVagueTerm) {
        score = Math.max(0, score - 30);
        suggestions.push('Avoid vague terms like "everyone" or "anyone". Be specific about your niche.');
    }

    // SPECIFICITY: Demographics mentioned (0-20 points)
    const demographicKeywords = [
        'age', 'years old', '18-', '25-', '30-', '40-', '50-',
        'students', 'professionals', 'parents', 'retirees',
        'male', 'female', 'men', 'women'
    ];

    if (containsKeywords(targetUser, demographicKeywords)) {
        score += 20;
    } else {
        suggestions.push('Consider adding demographic details (age range, profession, life stage)');
    }

    // BEHAVIOR: Specific behaviors or characteristics (0-25 points)
    const behaviorKeywords = [
        'who', 'that', 'actively', 'regularly', 'frequently', 'daily', 'weekly',
        'building', 'working', 'managing', 'creating', 'struggling', 'looking for',
        'tech-savvy', 'beginner', 'experienced', 'earning', 'making', 'spending'
    ];

    if (containsKeywords(targetUser, behaviorKeywords)) {
        score += 25;
    } else {
        suggestions.push('Describe behaviors or characteristics of your target users');
    }

    // NICHE BONUS: Specific professional roles or communities (0-25 points)
    const nicheKeywords = [
        'founders', 'developers', 'designers', 'marketers', 'indie hackers',
        'freelancers', 'consultants', 'coaches', 'teachers', 'writers',
        'photographers', 'creators', 'makers', 'saas', 'startup', 'entrepreneur'
    ];

    if (containsKeywords(targetUser, nicheKeywords)) {
        score += 25;
    } else {
        suggestions.push('Identify a specific niche or community your users belong to');
    }

    // Cap at 100
    score = Math.min(100, score);

    // Generate explanation
    let explanation = '';
    if (score >= 75) {
        explanation = 'Excellent! Your target user is specific and well-defined. This niche focus will help you validate more effectively.';
    } else if (score >= 50) {
        explanation = 'You have a reasonable target user definition, but it could be more specific. Adding details about demographics, behaviors, or the community they belong to would strengthen it.';
    } else {
        explanation = 'Your target user needs more specificity. Avoid broad terms like "everyone". Instead, focus on a specific niche with clear characteristics.';
    }

    return {
        score,
        label: getScoreLabel(score),
        explanation,
        suggestions: suggestions.length > 0 ? suggestions : ['Your target user definition is strong! You could still add more behavioral details.']
    };
}

/**
 * 3. MARKET SATURATION
 * 
 * Evaluates competitive landscape based on number of competitors.
 * 
 * RULES:
 * - 0 competitors: Risky (might mean no demand)
 * - 1-2 competitors: Healthy (validated market, room to compete)
 * - 3-5 competitors: Crowded (need strong differentiation)
 * - 6+ competitors: Saturated (very challenging)
 */
export function scoreMarketSaturation(competitorsText: string): ValidationResult & { competitorCount: number } {
    const competitors = parseCompetitors(competitorsText);
    const count = competitors.length;

    let score = 0;
    let explanation = '';
    const suggestions: string[] = [];

    if (count === 0) {
        score = 30;
        explanation = 'No competitors mentioned. This could mean you\'ve found a blue ocean, or it might indicate limited market demand. Validate carefully.';
        suggestions.push('Research if similar solutions exist - even indirect competitors or manual workarounds');
        suggestions.push('Talk to potential users about how they currently solve this problem');
    } else if (count === 1 || count === 2) {
        score = 85;
        explanation = 'Healthy competitive landscape. Few competitors means validated demand with room for differentiation.';
        suggestions.push('Study these competitors deeply - what do they do well? What are their gaps?');
        suggestions.push('Your differentiation will be key - make sure it\'s clear and compelling');
    } else if (count >= 3 && count <= 5) {
        score = 60;
        explanation = 'Moderately crowded market. Competition validates demand, but you\'ll need strong differentiation to stand out.';
        suggestions.push('Analyze what makes each competitor successful');
        suggestions.push('Find your unique angle - what can you do better or differently?');
        suggestions.push('Consider focusing on a specific underserved segment');
    } else {
        score = 35;
        explanation = 'Highly saturated market. Many competitors mean strong demand, but breaking through will be very challenging.';
        suggestions.push('Consider narrowing your target user to a specific underserved niche');
        suggestions.push('Identify a unique insight or approach that none of the competitors are using');
        suggestions.push('Be prepared for significant marketing and differentiation efforts');
    }

    return {
        score,
        label: getScoreLabel(score),
        explanation,
        suggestions,
        competitorCount: count
    };
}

/**
 * 4. RISK LEVEL
 * 
 * Assesses overall risk based on problem clarity, user definition, and competition.
 * Lower score = higher risk
 * 
 * RULES:
 * - Vague problem + vague user = high risk
 * - No competitors + low differentiation = high risk
 * - Clear problem + specific user + reasonable competition = low risk
 */
export function scoreRiskLevel(
    problemScore: number,
    targetUserScore: number,
    competitorCount: number,
    differentiationScore: number
): ValidationResult {
    let score = 0;
    const suggestions: string[] = [];

    // Problem and User Clarity (0-40 points)
    const avgClarity = (problemScore + targetUserScore) / 2;
    score += avgClarity * 0.4;

    // Market Validation (0-30 points)
    if (competitorCount === 0) {
        score += 10; // Risky - no validation
        suggestions.push('No competitors suggests unvalidated demand - talk to users ASAP');
    } else if (competitorCount <= 2) {
        score += 30; // Ideal
    } else if (competitorCount <= 5) {
        score += 20; // Moderate
    } else {
        score += 15; // Saturated
        suggestions.push('Highly competitive market - ensure you have a clear moat');
    }

    // Differentiation (0-30 points)
    score += differentiationScore * 0.3;

    // Additional risk factors
    if (problemScore < 50) {
        suggestions.push('Poorly defined problem increases risk of building something nobody needs');
    }
    if (targetUserScore < 50) {
        suggestions.push('Vague target user makes it hard to validate and market effectively');
    }
    if (differentiationScore < 50 && competitorCount > 0) {
        suggestions.push('Weak differentiation in a competitive market is risky');
    }

    // Invert score (because lower risk = higher score)
    score = Math.min(100, score);

    // Generate explanation
    let explanation = '';
    if (score >= 75) {
        explanation = 'Low risk. You have a clear problem, well-defined users, and reasonable market conditions. Good foundation for validation.';
    } else if (score >= 50) {
        explanation = 'Moderate risk. Some aspects are well-defined, but there are areas that need more clarity before building.';
    } else {
        explanation = 'Higher risk. Multiple factors suggest you should validate more thoroughly before investing significant time or money.';
    }

    return {
        score,
        label: getScoreLabel(score),
        explanation,
        suggestions: suggestions.length > 0 ? suggestions : ['Risk level is manageable. Focus on continuous validation with real users.']
    };
}

/**
 * 5. DIFFERENTIATION SCORE
 * 
 * Evaluates how unique or different the idea is.
 * 
 * RULES:
 * - Look for unique angles mentioned in description or motivation
 * - Check for personal insights or experiences
 * - Assess if there's a clear "why now" or "why this approach"
 */
export function scoreDifferentiation(
    description: string,
    motivation: string,
    competitorsText: string
): ValidationResult {
    let score = 0;
    const suggestions: string[] = [];

    const combined = `${description} ${motivation} ${competitorsText}`.toLowerCase();
    const wordCount = countMeaningfulWords(combined);

    // Base score from depth of explanation (0-25 points)
    if (wordCount < 30) {
        score += wordCount / 2;
        suggestions.push('Explain more about what makes your approach unique');
    } else {
        score += 25;
    }

    // UNIQUE ANGLE: Mentions differentiation (0-30 points)
    const uniqueKeywords = [
        'different', 'unlike', 'unique', 'only', 'first', 'new approach',
        'innovative', 'better', 'simpler', 'faster', 'cheaper', 'focused on',
        'specifically for', 'designed for', 'built for', 'tailored'
    ];

    if (containsKeywords(combined, uniqueKeywords)) {
        score += 30;
    } else {
        suggestions.push('Articulate what makes your solution different from alternatives');
    }

    // PERSONAL INSIGHT: Founder experience or unique perspective (0-25 points)
    const insightKeywords = [
        'i have', 'i\'ve', 'my experience', 'i noticed', 'i saw', 'i found',
        'i struggled', 'i built', 'i worked', '3 years', '5 years', 'experience',
        'personally', 'myself', 'i believe', 'i think', 'ive seen', "i've seen"
    ];

    if (containsKeywords(combined, insightKeywords)) {
        score += 25;
    } else {
        suggestions.push('Share your personal experience or unique insight into this problem');
    }

    // GAPS IN COMPETITION: Acknowledges competitor weaknesses (0-20 points)
    const gapKeywords = [
        'but they', 'however', 'gap', 'missing', 'lack', 'don\'t', 'not',
        'too expensive', 'too complex', 'too slow', 'outdated', 'bloated',
        'overlooked', 'ignore', 'expensive', 'complicated'
    ];

    if (containsKeywords(combined, gapKeywords)) {
        score += 20;
    } else {
        suggestions.push('Identify specific gaps or weaknesses in existing solutions');
    }

    // Cap at 100
    score = Math.min(100, score);

    // Generate explanation
    let explanation = '';
    if (score >= 75) {
        explanation = 'Strong differentiation. You have a clear unique angle and understand why your approach is different.';
    } else if (score >= 50) {
        explanation = 'Moderate differentiation. You have some unique elements, but could articulate your competitive advantage more clearly.';
    } else {
        explanation = 'Weak differentiation. It\'s not clear what makes your solution different or better than alternatives.';
    }

    return {
        score,
        label: getScoreLabel(score),
        explanation,
        suggestions: suggestions.length > 0 ? suggestions : ['Your differentiation is clear. Keep refining your unique value proposition.']
    };
}

// ==================== MAIN VALIDATION FUNCTION ====================

/**
 * MAIN VALIDATION ENGINE
 * 
 * Takes idea form data and returns comprehensive validation results.
 * This is the only function that UI components need to call.
 * 
 * @param ideaData - Complete form data from user
 * @returns ValidationResults with scores, explanations, and suggestions
 */
export function validateIdea(ideaData: IdeaFormData): ValidationResults {
    // Score each category independently
    const problemClarity = scoreProblemClarity(ideaData.problem);
    const targetUserStrength = scoreTargetUserStrength(ideaData.targetUser);
    const marketSaturation = scoreMarketSaturation(ideaData.competitors);
    const differentiation = scoreDifferentiation(
        ideaData.description,
        ideaData.motivation,
        ideaData.competitors
    );

    // Risk depends on other scores
    const riskLevel = scoreRiskLevel(
        problemClarity.score,
        targetUserStrength.score,
        marketSaturation.competitorCount,
        differentiation.score
    );

    // Calculate weighted overall score
    // Weights: Problem (25%), User (25%), Market (15%), Risk (15%), Differentiation (20%)
    const overallScore = Math.round(
        problemClarity.score * 0.25 +
        targetUserStrength.score * 0.25 +
        marketSaturation.score * 0.15 +
        riskLevel.score * 0.15 +
        differentiation.score * 0.20
    );

    return {
        problemClarity,
        targetUserStrength,
        marketSaturation,
        riskLevel,
        differentiation,
        overallScore
    };
}

/**
 * LEGACY FUNCTION - for backward compatibility
 * Converts new ValidationResults to old ValidationScores format
 */
export function validateIdeaLegacy(ideaData: IdeaFormData): {
    problemClarity: number;
    targetUserStrength: number;
    marketSaturation: 'Low' | 'Medium' | 'High';
    riskLevel: 'Low' | 'Medium' | 'High';
    differentiation: number;
} {
    const results = validateIdea(ideaData);

    // Convert market saturation
    let marketSat: 'Low' | 'Medium' | 'High';
    if (results.marketSaturation.competitorCount <= 2) marketSat = 'Low';
    else if (results.marketSaturation.competitorCount <= 5) marketSat = 'Medium';
    else marketSat = 'High';

    // Convert risk level (invert score)
    let risk: 'Low' | 'Medium' | 'High';
    if (results.riskLevel.score >= 75) risk = 'Low';
    else if (results.riskLevel.score >= 50) risk = 'Medium';
    else risk = 'High';

    return {
        problemClarity: results.problemClarity.score,
        targetUserStrength: results.targetUserStrength.score,
        marketSaturation: marketSat,
        riskLevel: risk,
        differentiation: results.differentiation.score
    };
}
