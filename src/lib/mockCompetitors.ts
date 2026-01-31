import { Competitor } from '../types';
import { detectBusinessType, BusinessType } from './businessTypeDetection';
import type { IdeaFormData } from '../types';

/**
 * CONTEXT-AWARE COMPETITOR GENERATOR
 * 
 * Generates competitor analysis tailored to the business type.
 * Different industries have different competitive dynamics.
 */

/**
 * Parse competitor names from text
 */
function parseCompetitorNames(competitorsText: string): string[] {
    if (!competitorsText.trim()) return [];

    return competitorsText
        .split(/[,\n]|(?:\s+and\s+)/i)
        .map(c => c.trim())
        .filter(c => c.length > 0)
        .slice(0, 5); // Max 5 competitors
}

/**
 * Generate competitor analysis based on business type
 */
export function generateMockCompetitors(
    ideaTitle: string,
    competitorsText: string,
    ideaData?: IdeaFormData
): Competitor[] {
    const competitorNames = parseCompetitorNames(competitorsText);

    // If no idea data provided, use generic competitors
    if (!ideaData) {
        return generateGenericCompetitors(competitorNames);
    }

    // Detect business type
    const context = detectBusinessType(ideaData);

    // Generate context-specific competitors
    return generateContextualCompetitors(
        competitorNames,
        context.primaryType,
        context.isB2B
    );
}

/**
 * Generate generic competitors (fallback)
 */
function generateGenericCompetitors(names: string[]): Competitor[] {
    if (names.length === 0) {
        return [{
            name: 'Manual Processes',
            strengths: [
                'Free and familiar to users',
                'Complete control and flexibility',
                'No learning curve or onboarding'
            ],
            gaps: [
                'Time-consuming and error-prone',
                'Doesn\'t scale with growth',
                'No data insights or automation'
            ]
        }];
    }

    return names.map((name, index) => ({
        name,
        ...getGenericCompetitorProfile(index)
    }));
}

/**
 * Generate contextual competitors based on business type
 */
function generateContextualCompetitors(
    names: string[],
    type: BusinessType,
    isB2B: boolean
): Competitor[] {
    if (names.length === 0) {
        return getNoCompetitorAnalysis(type);
    }

    return names.map((name, index) => {
        const profile = getCompetitorProfileByType(type, isB2B, index);
        return {
            name,
            ...profile
        };
    });
}

/**
 * Analysis when no competitors are mentioned
 */
function getNoCompetitorAnalysis(type: BusinessType): Competitor[] {
    const profiles: Record<BusinessType, Competitor> = {
        'b2b-saas': {
            name: 'Manual Workflows',
            strengths: [
                'No upfront cost or subscription fees',
                'Teams already familiar with current process',
                'Full control over data and workflow'
            ],
            gaps: [
                'Time-intensive manual work reduces productivity',
                'Prone to human error and inconsistency',
                'No centralized data or reporting capabilities'
            ]
        },
        'b2c-saas': {
            name: 'DIY / Free Tools',
            strengths: [
                'Completely free to use',
                'No commitment or sign-up required',
                'Simple and straightforward'
            ],
            gaps: [
                'Limited features and functionality',
                'No support or community',
                'Doesn\'t scale with user needs'
            ]
        },
        'ecommerce': {
            name: 'Traditional Retail Stores',
            strengths: [
                'Physical product inspection before purchase',
                'Instant gratification - take it home today',
                'Personal service and recommendations'
            ],
            gaps: [
                'Limited hours and geographic reach',
                'Higher prices due to overhead costs',
                'Inconvenient - requires travel time'
            ]
        },
        'marketplace': {
            name: 'Direct Peer-to-Peer',
            strengths: [
                'No platform fees or commissions',
                'Direct negotiation between parties',
                'Personal relationships and trust'
            ],
            gaps: [
                'No trust layer or dispute resolution',
                'Limited discovery - hard to find options',
                'No standardized quality or vetting'
            ]
        },
        'food-beverage': {
            name: 'Traditional Restaurants',
            strengths: [
                'Established locations and foot traffic',
                'Full dining experience and ambiance',
                'Trusted brand and consistent quality'
            ],
            gaps: [
                'Limited to physical location',
                'Higher prices due to overhead',
                'Fixed menu with limited customization'
            ]
        },
        'nonprofit': {
            name: 'Existing Charities',
            strengths: [
                'Established donor base and reputation',
                'Tax-exempt status and infrastructure',
                'Experience in the cause area'
            ],
            gaps: [
                'High overhead and administrative costs',
                'Slow to innovate or try new approaches',
                'May not address specific niche needs'
            ]
        },
        'healthcare': {
            name: 'Traditional In-Person Care',
            strengths: [
                'Face-to-face interaction with providers',
                'Comprehensive diagnostic equipment',
                'Insurance coverage and reimbursement'
            ],
            gaps: [
                'Requires travel and waiting time',
                'Expensive without insurance',
                'Limited availability and scheduling'
            ]
        },
        'education': {
            name: 'Traditional Education',
            strengths: [
                'Accredited and recognized credentials',
                'Structured curriculum and deadlines',
                'In-person interaction and networking'
            ],
            gaps: [
                'Expensive tuition and fees',
                'Inflexible schedule - must attend at set times',
                'One-size-fits-all approach'
            ]
        },
        'fintech': {
            name: 'Traditional Banks',
            strengths: [
                'FDIC insured and regulated',
                'Physical branches for in-person service',
                'Established trust and reputation'
            ],
            gaps: [
                'High fees and minimum balances',
                'Slow processes (3-5 business days)',
                'Poor digital experience and mobile apps'
            ]
        },
        'content-media': {
            name: 'Traditional Media',
            strengths: [
                'Professional high-quality production',
                'Established audience and distribution',
                'Credibility and editorial standards'
            ],
            gaps: [
                'One-way communication - no engagement',
                'Expensive subscription or cable required',
                'Limited personalization or customization'
            ]
        },
        'service': {
            name: 'Traditional Service Providers',
            strengths: [
                'Personal relationship and trust',
                'Customized to specific needs',
                'Local and responsive'
            ],
            gaps: [
                'Expensive hourly or project rates',
                'Limited availability and capacity',
                'Inconsistent quality across providers'
            ]
        },
        'general': {
            name: 'Current Alternative',
            strengths: [
                'Familiar and established',
                'Users already know how to use it',
                'Proven track record'
            ],
            gaps: [
                'Not optimized for this specific use case',
                'Missing key features users need',
                'Opportunity for improvement'
            ]
        }
    };

    return [profiles[type]];
}

/**
 * Get competitor profile templates by business type
 */
function getCompetitorProfileByType(
    type: BusinessType,
    isB2B: boolean,
    index: number
): Omit<Competitor, 'name'> {
    // Rotate through different competitor archetypes
    const archetypes = getCompetitorArchetypes(type, isB2B);
    return archetypes[index % archetypes.length];
}

/**
 * Get competitor archetypes for each business type
 */
function getCompetitorArchetypes(
    type: BusinessType,
    isB2B: boolean
): Array<Omit<Competitor, 'name'>> {
    if (type === 'b2b-saas' || (type === 'b2c-saas' && isB2B)) {
        return [
            {
                strengths: [
                    'Enterprise-grade features and security',
                    'Large customer base and market presence',
                    'Extensive integrations with other tools'
                ],
                gaps: [
                    'Complex UI overwhelming for small teams',
                    'Expensive pricing tiers ($100+/user/month)',
                    'Slow customer support response times'
                ]
            },
            {
                strengths: [
                    'Modern interface and good UX',
                    'Quick setup and onboarding',
                    'Active development and new features'
                ],
                gaps: [
                    'Limited enterprise features and permissions',
                    'Lacks industry-specific customization',
                    'Newer company - less proven at scale'
                ]
            },
            {
                strengths: [
                    'Comprehensive all-in-one solution',
                    'Mature product with proven reliability',
                    'Good documentation and training resources'
                ],
                gaps: [
                    'Feature bloat - too many unused features',
                    'Outdated interface and technology',
                    'Rigid workflows hard to customize'
                ]
            }
        ];
    }

    if (type === 'b2c-saas') {
        return [
            {
                strengths: [
                    'Large user base and network effects',
                    'Polished mobile apps (iOS & Android)',
                    'Free tier available to try'
                ],
                gaps: [
                    'Premium features locked behind paywall',
                    'Privacy concerns with data collection',
                    'Generic experience not tailored to niche'
                ]
            },
            {
                strengths: [
                    'Simple and intuitive to use',
                    'Beautiful design and aesthetics',
                    'Fast and responsive performance'
                ],
                gaps: [
                    'Limited features compared to competitors',
                    'No API or advanced customization',
                    'Minimal customer support options'
                ]
            },
            {
                strengths: [
                    'Well-established brand trust',
                    'Cross-platform sync (web, mobile, desktop)',
                    'Strong community and content library'
                ],
                gaps: [
                    'Hasn\'t innovated in years - stagnant',
                    'Cluttered interface from feature creep',
                    'Expensive for what you get ($15-30/mo)'
                ]
            }
        ];
    }

    if (type === 'ecommerce') {
        return [
            {
                strengths: [
                    'Fast shipping (Prime/same-day available)',
                    'Wide selection and inventory availability',
                    'Trusted brand with easy returns'
                ],
                gaps: [
                    'Impersonal - no curated experience',
                    'Overwhelm of choice makes decisions hard',
                    'Competitive pricing but low margins'
                ]
            },
            {
                strengths: [
                    'Specialized in this product category',
                    'Expert recommendations and guides',
                    'High-quality products and curation'
                ],
                gaps: [
                    'Limited product selection',
                    'Higher prices than mass market',
                    'Slower shipping times'
                ]
            }
        ];
    }

    if (type === 'marketplace') {
        return [
            {
                strengths: [
                    'Huge supply of providers to choose from',
                    'Built-in payment and trust systems',
                    'Ratings and reviews for quality assurance'
                ],
                gaps: [
                    'High commission fees (15-30%)',
                    'Race to the bottom on pricing',
                    'Generic - not specialized for this vertical'
                ]
            },
            {
                strengths: [
                    'Specialized in this specific niche',
                    'Vetted providers with quality standards',
                    'Tailored features for this industry'
                ],
                gaps: [
                    'Smaller selection limits options',
                    'Still charges significant fees',
                    'May lack certain tools or integrations'
                ]
            }
        ];
    }

    if (type === 'food-beverage') {
        return [
            {
                strengths: [
                    'Wide restaurant selection and availability',
                    'Fast delivery times (30-45 min)',
                    'Large driver network in major cities'
                ],
                gaps: [
                    'High delivery fees ($5-10) and markup',
                    'Quality inconsistent - depends on driver',
                    'Not profitable for restaurants - takes 30% cut'
                ]
            },
            {
                strengths: [
                    'Established brand and partnerships',
                    'Loyalty programs and discounts',
                    'Reliable service in certain areas'
                ],
                gaps: [
                    'Limited to chain restaurants',
                    'Poor customer support experience',
                    'Expensive for frequent users'
                ]
            }
        ];
    }

    if (type === 'nonprofit') {
        return [
            {
                strengths: [
                    'Long history and established reputation',
                    'Large donor base and funding',
                    'Global reach and infrastructure'
                ],
                gaps: [
                    'High overhead - only 60-70% goes to cause',
                    'Slow to adapt to new approaches',
                    'Not focused on this specific issue'
                ]
            },
            {
                strengths: [
                    'Grassroots community engagement',
                    'Transparent operations and impact',
                    'Passionate team and volunteers'
                ],
                gaps: [
                    'Limited resources and funding',
                    'Lacks scale to make systemic change',
                    'Volunteer-run can be inconsistent'
                ]
            }
        ];
    }

    if (type === 'healthcare') {
        return [
            {
                strengths: [
                    'Licensed medical professionals',
                    'Insurance accepted and billable',
                    'Comprehensive diagnostic capabilities'
                ],
                gaps: [
                    'Expensive without good insurance',
                    'Long wait times for appointments',
                    'Limited availability (office hours only)'
                ]
            },
            {
                strengths: [
                    'Convenient telemedicine platform',
                    'Quick access to doctors (often same-day)',
                    'Lower cost than in-person visits'
                ],
                gaps: [
                    'Limited to certain conditions (can\'t examine physically)',
                    'Not always covered by insurance',
                    'Quality varies by provider'
                ]
            }
        ];
    }

    // Default/Generic archetypes for other types
    return [
        {
            strengths: [
                'Established market presence',
                'Proven track record',
                'Well-funded with resources'
            ],
            gaps: [
                'Not specialized for this use case',
                'Expensive or high barrier to entry',
                'Slow to innovate'
            ]
        },
        {
            strengths: [
                'Modern approach and user experience',
                'Growing quickly with momentum',
                'Listen to customer feedback'
            ],
            gaps: [
                'Still building out key features',
                'Smaller team means slower support',
                'Less proven at enterprise scale'
            ]
        }
    ];
}

/**
 * Get generic competitor profile (fallback)
 */
function getGenericCompetitorProfile(index: number): Omit<Competitor, 'name'> {
    const profiles = [
        {
            strengths: [
                'Large existing user base',
                'Strong brand recognition',
                'Well-funded with many features'
            ],
            gaps: [
                'Complex interface overwhelming for new users',
                'Expensive pricing for small users',
                'Slow to adapt to user feedback'
            ]
        },
        {
            strengths: [
                'Modern, intuitive user experience',
                'Fast iteration and updates',
                'Active community engagement'
            ],
            gaps: [
                'Limited integrations with other tools',
                'Lacks some enterprise features',
                'Customer support could be better'
            ]
        },
        {
            strengths: [
                'Free or low-cost option',
                'Highly customizable',
                'No vendor lock-in'
            ],
            gaps: [
                'Requires technical expertise to set up',
                'No official support',
                'Time-consuming to maintain'
            ]
        }
    ];

    return profiles[index % profiles.length];
}
