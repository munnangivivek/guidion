import { IdeaFormData } from '../types';

/**
 * BUSINESS TYPE DETECTION
 * 
 * Analyzes the idea inputs to determine business type and characteristics.
 * This enables context-aware competitor analysis and action plans.
 * 
 * Types detected:
 * - B2B SaaS
 * - B2C SaaS
 * - E-commerce / Marketplace
 * - Food & Beverage
 * - Nonprofit / Social Impact
 * - Healthcare / Wellness
 * - Education / EdTech
 * - Fintech / Finance
 * - Content / Media
 * - Service / Consulting
 */

export type BusinessType =
    | 'b2b-saas'
    | 'b2c-saas'
    | 'ecommerce'
    | 'marketplace'
    | 'food-beverage'
    | 'nonprofit'
    | 'healthcare'
    | 'education'
    | 'fintech'
    | 'content-media'
    | 'service'
    | 'general';

export interface BusinessContext {
    primaryType: BusinessType;
    secondaryTypes: BusinessType[];
    isB2B: boolean;
    isB2C: boolean;
    isSaaS: boolean;
    isPhysical: boolean;
    characteristics: string[];
}

/**
 * Detect business type from idea inputs
 */
export function detectBusinessType(ideaData: IdeaFormData): BusinessContext {
    const combined = `${ideaData.title} ${ideaData.description} ${ideaData.problem} ${ideaData.targetUser}`.toLowerCase();

    const types: BusinessType[] = [];
    const characteristics: string[] = [];

    // B2B SaaS Detection
    const b2bSaasKeywords = [
        'businesses', 'companies', 'teams', 'enterprises', 'organizations',
        'b2b', 'saas', 'crm', 'analytics', 'dashboard', 'api', 'integration',
        'workflow', 'automation', 'collaboration', 'productivity tool',
        'project management', 'sales', 'marketing platform', 'hr software'
    ];
    if (containsAny(combined, b2bSaasKeywords)) {
        types.push('b2b-saas');
        characteristics.push('Requires enterprise sales, longer sales cycles');
    }

    // B2C SaaS Detection
    const b2cSaasKeywords = [
        'individuals', 'personal', 'your', 'users', 'consumers', 'people',
        'subscription', 'freemium', 'mobile app', 'web app', 'platform',
        'social', 'productivity', 'fitness app', 'meditation', 'journal'
    ];
    if (containsAny(combined, b2cSaasKeywords) && !types.includes('b2b-saas')) {
        types.push('b2c-saas');
        characteristics.push('Needs viral growth, low-touch onboarding');
    }

    // E-commerce Detection
    const ecommerceKeywords = [
        'store', 'shop', 'sell', 'products', 'merchandise', 'inventory',
        'ecommerce', 'e-commerce', 'retail', 'buy', 'purchase', 'shopping',
        'checkout', 'cart', 'shipping', 'dropshipping'
    ];
    if (containsAny(combined, ecommerceKeywords)) {
        types.push('ecommerce');
        characteristics.push('Inventory management, logistics critical');
    }

    // Marketplace Detection
    const marketplaceKeywords = [
        'marketplace', 'platform connecting', 'buyers and sellers', 'gig',
        'freelance', 'service providers', 'two-sided', 'commission',
        'matching', 'booking', 'hiring'
    ];
    if (containsAny(combined, marketplaceKeywords)) {
        types.push('marketplace');
        characteristics.push('Chicken-and-egg problem, need both sides');
    }

    // Food & Beverage Detection
    const foodKeywords = [
        'food', 'delivery', 'restaurant', 'meal', 'recipe', 'cooking',
        'eat', 'dining', 'beverage', 'coffee', 'kitchen', 'chef',
        'nutrition', 'grocery', 'catering'
    ];
    if (containsAny(combined, foodKeywords)) {
        types.push('food-beverage');
        characteristics.push('Logistics-heavy, perishable inventory');
    }

    // Nonprofit Detection
    const nonprofitKeywords = [
        'nonprofit', 'non-profit', 'charity', 'donation', 'volunteer',
        'social impact', 'community', 'cause', 'awareness', 'advocacy',
        'fundraising', 'grant', 'mission', '.org'
    ];
    if (containsAny(combined, nonprofitKeywords)) {
        types.push('nonprofit');
        characteristics.push('Different metrics: impact over revenue');
    }

    // Healthcare Detection
    const healthcareKeywords = [
        'health', 'medical', 'patient', 'doctor', 'healthcare', 'clinic',
        'wellness', 'mental health', 'therapy', 'diagnosis', 'treatment',
        'telemedicine', 'prescription', 'hospital', 'fitness', 'exercise'
    ];
    if (containsAny(combined, healthcareKeywords)) {
        types.push('healthcare');
        characteristics.push('Regulatory compliance (HIPAA, etc.) required');
    }

    // Education Detection
    const educationKeywords = [
        'education', 'learning', 'course', 'student', 'teacher', 'school',
        'training', 'edtech', 'curriculum', 'teach', 'university', 'college',
        'classroom', 'tutor', 'skill', 'certification', 'online learning'
    ];
    if (containsAny(combined, educationKeywords)) {
        types.push('education');
        characteristics.push('Accreditation, quality of content critical');
    }

    // Fintech Detection
    const fintechKeywords = [
        'payment', 'finance', 'banking', 'money', 'transaction', 'wallet',
        'fintech', 'investment', 'loan', 'credit', 'debit', 'crypto',
        'savings', 'budget', 'financial', 'insurance', 'trading'
    ];
    if (containsAny(combined, fintechKeywords)) {
        types.push('fintech');
        characteristics.push('Heavy regulation, trust & security paramount');
    }

    // Content/Media Detection
    const contentKeywords = [
        'content', 'media', 'video', 'podcast', 'blog', 'news', 'article',
        'streaming', 'creator', 'publish', 'audience', 'followers',
        'newsletter', 'journalism', 'entertainment'
    ];
    if (containsAny(combined, contentKeywords)) {
        types.push('content-media');
        characteristics.push('Engagement and retention are key metrics');
    }

    // Service Detection
    const serviceKeywords = [
        'service', 'consulting', 'agency', 'professional', 'expert',
        'advisor', 'coach', 'freelance', 'contractor', 'on-demand'
    ];
    if (containsAny(combined, serviceKeywords) && types.length === 0) {
        types.push('service');
        characteristics.push('Time-for-money model, harder to scale');
    }

    // Determine primary type
    const primaryType = types.length > 0 ? types[0] : 'general';
    const secondaryTypes = types.slice(1);

    // Determine B2B vs B2C
    const isB2B = primaryType === 'b2b-saas' ||
        containsAny(combined, ['businesses', 'companies', 'enterprises', 'b2b']);
    const isB2C = !isB2B;

    // Determine if SaaS
    const isSaaS = primaryType.includes('saas') ||
        containsAny(combined, ['saas', 'software', 'platform', 'app', 'subscription']);

    // Determine if physical products
    const isPhysical = ['ecommerce', 'food-beverage', 'marketplace'].includes(primaryType);

    return {
        primaryType,
        secondaryTypes,
        isB2B,
        isB2C,
        isSaaS,
        isPhysical,
        characteristics
    };
}

/**
 * Helper function to check if text contains any of the keywords
 */
function containsAny(text: string, keywords: string[]): boolean {
    return keywords.some(keyword => text.includes(keyword));
}

/**
 * Get friendly label for business type
 */
export function getBusinessTypeLabel(type: BusinessType): string {
    const labels: Record<BusinessType, string> = {
        'b2b-saas': 'B2B SaaS',
        'b2c-saas': 'B2C SaaS',
        'ecommerce': 'E-commerce',
        'marketplace': 'Marketplace',
        'food-beverage': 'Food & Beverage',
        'nonprofit': 'Nonprofit / Social Impact',
        'healthcare': 'Healthcare / Wellness',
        'education': 'Education / EdTech',
        'fintech': 'Finance / Fintech',
        'content-media': 'Content / Media',
        'service': 'Service / Consulting',
        'general': 'General'
    };

    return labels[type];
}
