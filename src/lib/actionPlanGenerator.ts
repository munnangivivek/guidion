import { ActionItem } from '../types';
import { detectBusinessType, BusinessType } from './businessTypeDetection';
import type { IdeaFormData } from '../types';

/**
 * CONTEXT-AWARE ACTION PLAN GENERATOR
 * 
 * Generates 7-day validation action plans tailored to business type.
 * Different business models require different validation approaches.
 */

/**
 * Generate action plan based on idea context
 */
export function generateActionPlan(ideaData?: IdeaFormData): ActionItem[] {
    if (!ideaData) {
        return generateGenericActionPlan();
    }

    const context = detectBusinessType(ideaData);
    return generateContextualActionPlan(context.primaryType);
}

/**
 * Generate generic action plan (fallback)
 */
function generateGenericActionPlan(): ActionItem[] {
    return [
        {
            day: 1,
            title: 'Define Your Target User',
            description: 'Write a detailed profile of your ideal user. Include demographics, behaviors, pain points, and where they spend time online.',
            completed: false
        },
        {
            day: 2,
            title: 'Interview 5 Potential Users',
            description: 'Reach out to people who match your target user profile. Ask about their current solution and pain points. Focus on listening, not pitching.',
            completed: false
        },
        {
            day: 3,
            title: 'Research Competitors Deeply',
            description: 'Sign up for competitor products. Use them for real tasks. Document what they do well and where they fall short.',
            completed: false
        },
        {
            day: 4,
            title: 'Create a Landing Page',
            description: 'Build a simple landing page explaining your solution. Include an email signup or waitlist. Use this to gauge interest.',
            completed: false
        },
        {
            day: 5,
            title: 'Share With Target Communities',
            description: 'Post your landing page in relevant online communities (Reddit, forums, Slack groups). Collect feedback and signups.',
            completed: false
        },
        {
            day: 6,
            title: 'Analyze Feedback & Refine',
            description: 'Review all user interviews and feedback. Identify patterns. Refine your problem statement and solution based on what you learned.',
            completed: false
        },
        {
            day: 7,
            title: 'Decide: Build, Pivot, or Stop',
            description: 'Based on validation signals, decide whether to build an MVP, pivot your approach, or move on to a different idea.',
            completed: false
        }
    ];
}

/**
 * Generate contextual action plan based on business type
 */
function generateContextualActionPlan(type: BusinessType): ActionItem[] {
    const plans: Record<BusinessType, ActionItem[]> = {
        'b2b-saas': [
            {
                day: 1,
                title: 'Identify Target Companies & Roles',
                description: 'List 20 companies that fit your ideal customer profile. Identify specific roles (titles) within these companies who experience your problem.',
                completed: false
            },
            {
                day: 2,
                title: 'Conduct 5 Customer Discovery Calls',
                description: 'Reach out on LinkedIn. Book 15-min calls with prospects. Ask about their current workflow, pain points, and budget for solutions. Don\'t pitch yet.',
                completed: false
            },
            {
                day: 3,
                title: 'Map the Buying Process',
                description: 'Understand who makes purchasing decisions, typical sales cycle length, procurement requirements, and budget approval process.',
                completed: false
            },
            {
                day: 4,
                title: 'Create a Product Demo (Video or Slides)',
                description: 'Build a clickable prototype or demo video showing your solution. Focus on the core workflow that solves the top pain point.',
                completed: false
            },
            {
                day: 5,
                title: 'Get 3 Companies to Pilot',
                description: 'Share your demo with prospects. Ask if they\'d pilot your solution for free in exchange for feedback. Aim for 3 commitments.',
                completed: false
            },
            {
                day: 6,
                title: 'Test Pricing & Willingness to Pay',
                description: 'Ask pilot users what they currently spend on this problem and what they\'d pay for your solution. Validate pricing assumptions.',
                completed: false
            },
            {
                day: 7,
                title: 'Secure a Letter of Intent',
                description: 'Get at least one company to commit to paying when you launch. A signed letter of intent validates real demand.',
                completed: false
            }
        ],

        'b2c-saas': [
            {
                day: 1,
                title: 'Define Your Niche User Persona',
                description: 'Create a specific user persona (age, job, goals, frustrations). Avoid "everyone" - niche down. Find where they hang out online.',
                completed: false
            },
            {
                day: 2,
                title: 'Interview 10 Target Users',
                description: 'Find users in online communities, social media, or your network. Ask abouthow they currently solve this problem and what they\'d pay for a better solution.',
                completed: false
            },
            {
                day: 3,
                title: 'Analyze Competitor Reviews',
                description: 'Read 1-star to 3-star reviews of competitors on app stores or review sites. Identify recurring complaints - these are your opportunities.',
                completed: false
            },
            {
                day: 4,
                title: 'Build a Waitlist Landing Page',
                description: 'Create a landing page with a clear headline, 3 benefits, and email signup. Use Carrd, Webflow, or similar. Goal: 50 signups in 3 days.',
                completed: false
            },
            {
                day: 5,
                title: 'Drive Traffic to Your Landing Page',
                description: 'Share in relevant subreddits, Facebook groups, Twitter, or Product Hunt. Track where signups come from to identify best channels.',
                completed: false
            },
            {
                day: 6,
                title: 'Email Survey to Waitlist',
                description: 'Send a survey to signups. Ask: What\'s their #1 pain point? What features matter most? What would they pay? Aim for 20% response rate.',
                completed: false
            },
            {
                day: 7,
                title: 'Evaluate Demand Signals',
                description: 'Review: Did you get 50+ signups? Strong survey responses? People asking "when will this be ready?" If yes, build an MVP. If no, refine or pivot.',
                completed: false
            }
        ],

        'ecommerce': [
            {
                day: 1,
                title: 'Identify Your Product & Suppliers',
                description: 'Finalize exactly what you\'re selling. Find 3 potential suppliers (Alibaba, local manufacturers, dropshipping partners). Get pricing quotes.',
                completed: false
            },
            {
                day: 2,
                title: 'Research Target Customer & Pricing',
                description: 'Who will buy this? Survey 10-15 potential customers about what they currently use, frustrations, and price sensitivity. Calculate target margins.',
                completed: false
            },
            {
                day: 3,
                title: 'Analyze Competitor Stores',
                description: 'Study 5 competitors. Note their pricing, unique selling points, shipping policies, and customer reviews. Find gaps you can fill.',
                completed: false
            },
            {
                day: 4,
                title: 'Create a Product Landing Page',
                description: 'Build a simple store page with product photos, description, and "Notify Me" or pre-order button. Use Shopify trial or similar.',
                completed: false
            },
            {
                day: 5,
                title: 'Run a Small Ad Campaign',
                description: 'Spend $50-100 on Facebook/Instagram ads to your landing page. Track click-through rates and pre-orders/interest. Test messaging variations.',
                completed: false
            },
            {
                day: 6,
                title: 'Calculate Unit Economics',
                description: 'Based on supplier costs, shipping, ads, and pricing, calculate profit per unit. Ensure margins work. Factor in returns and customer acquisition cost.',
                completed: false
            },
            {
                day: 7,
                title: 'Make First 10 Sales (Pre-orders or MVP)',
                description: 'Either take pre-orders or order small inventory to fulfill first 10 sales. Validate that people will actually pay, not just show interest.',
                completed: false
            }
        ],

        'marketplace': [
            {
                day: 1,
                title: 'Choose Which Side to Start With',
                description: 'In marketplace, you need buyers and sellers (or renters/providers). Decide which side is easier to get first. Usually start with supply side.',
                completed: false
            },
            {
                day: 2,
                title: 'Recruit 10 Suppliers/Providers',
                description: 'Manually recruit your first supply side (sellers, hosts, service providers). Interview them about current alternatives and pain points.',
                completed: false
            },
            {
                day: 3,
                title: 'Interview 10 Demand-Side Users',
                description: 'Talk to potential buyers/customers. Understand how they currently find what you\'re offering. What would make them switch platforms?',
                completed: false
            },
            {
                day: 4,
                title: 'Build a Simple Directory/Listing',
                description: 'Create a basic webpage listing your supply side. Include search/filter, descriptions, and a way to express interest or contact.',
                completed: false
            },
            {
                day: 5,
                title: 'Drive Demand to Your Listings',
                description: 'Share your marketplace in communities where your demand side hangs out. Track how many inquiries/bookings happen.',
                completed: false
            },
            {
                day: 6,
                title: 'Facilitate First 5 Transactions',
                description: 'Manually help close first 5 transactions. Handle payments offline if needed. Focus on great experience for both sides.',
                completed: false
            },
            {
                day: 7,
                title: 'Validate Unit Economics & Retention',
                description: 'Did transactions happen without you? Will users come back? What commission/fee can you charge? Ensure marketplace dynamics work.',
                completed: false
            }
        ],

        'food-beverage': [
            {
                day: 1,
                title: 'Define Your Food Concept & Target Market',
                description: 'Decide exact menu/offerings and who you\'re serving (students, office workers, health-conscious, etc.). Research local demand.',
                completed: false
            },
            {
                day: 2,
                title: 'Test Menu Items With Real People',
                description: 'Cook your planned menu for 10-15 people (friends, target customers). Collect detailed feedback on taste, portion size, pricing.',
                completed: false
            },
            {
                day: 3,
                title: 'Research Food Regulations & Permits',
                description: 'Check local health department requirements, food handler permits, commercial kitchen regulations. Understand costs and timeline to operate legally.',
                completed: false
            },
            {
                day: 4,
                title: 'Calculate Food Costs & Pricing',
                description: 'Price out all ingredients from suppliers. Calculate cost per serving. Factor in packaging, delivery (if applicable), and operating costs. Set menu prices.',
                completed: false
            },
            {
                day: 5,
                title: 'Run a Pop-Up or Pre-Orders',
                description: 'Sell your food at a local event, farmer\'s market, or take 20 pre-orders from your network. Validate people will actually pay.',
                completed: false
            },
            {
                day: 6,
                title: 'Analyze Customer Feedback',
                description: 'Review feedback from your pop-up. What sold best? What didn\'t? Would customers order again? What price felt right?',
                completed: false
            },
            {
                day: 7,
                title: 'Decide on Next Steps',
                description: 'Based on validation, decide: build a ghost kitchen, partner with existing restaurants, start catering, or scale pop-ups. Plan next month.',
                completed: false
            }
        ],

        'nonprofit': [
            {
                day: 1,
                title: 'Clarify Mission & Theory of Change',
                description: 'Write a clear mission statement and theory of change: What problem? For whom? How will you solve it? What\'s the measurable impact?',
                completed: false
            },
            {
                day: 2,
                title: 'Interview People Affected by the Issue',
                description: 'Talk to 10+ people who experience the problem you\'re addressing. Understand their needs, barriers, and what solutions they\'ve tried.',
                completed: false
            },
            {
                day: 3,
                title: 'Research Existing Organizations',
                description: 'Identify nonprofits already working in this space. What are they doing well? What gaps exist? Could you partner instead of compete?',
                completed: false
            },
            {
                day: 4,
                title: 'Test Your Solution With a Pilot',
                description: 'Run a small pilot program serving 10-20 people. Measure outcomes. Document what works and what doesn\'t.',
                completed: false
            },
            {
                day: 5,
                title: 'Build a Simple Website & Story',
                description: 'Create a website explaining your mission, impact, and approach. Include compelling stories and photos. Add a donate button (test willingness to give).',
                completed: false
            },
            {
                day: 6,
                title: 'Recruit 5-10 Volunteers or Advisors',
                description: 'Find people passionate about your cause. Get them involved. Their engagement validates your mission resonates with others.',
                completed: false
            },
            {
                day: 7,
                title: 'Raise First $1,000 in Donations',
                description: 'Ask your network for small donations ($25-100). Track who gives and why. This validates people will financially support your cause.',
                completed: false
            }
        ],

        'healthcare': [
            {
                day: 1,
                title: 'Research Healthcare Regulations',
                description: 'Understand HIPAA, FDA requirements (if medical device), licensure needs, and insurance billing. Consult a healthcare compliance expert if possible.',
                completed: false
            },
            {
                day: 2,
                title: 'Interview 10 Patients/Users',
                description: 'Talk to people who experience the health issue you\'re addressing. Understand their journey, pain points, and what solutions they\'ve tried.',
                completed: false
            },
            {
                day: 3,
                title: 'Talk to 5 Healthcare Providers',
                description: 'Interview doctors, nurses, or therapists who would use or recommend your solution. Understand their workflow, concerns, and adoption barriers.',
                completed: false
            },
            {
                day: 4,
                title: 'Study Reimbursement & Business Model',
                description: 'Research if insurance covers similar solutions, typical reimbursement rates, and whether users would pay out-of-pocket. Define revenue model.',
                completed: false
            },
            {
                day: 5,
                title: 'Create a Clinical Validation Plan',
                description: 'Outline how you\'ll prove clinical efficacy. Do you need a pilot study? IRB approval? Partner with a medical institution? Plan next steps.',
                completed: false
            },
            {
                day: 6,
                title: 'Build a Proof-of-Concept (Non-Clinical)',
                description: 'Create a non-diagnostic prototype or demo you can show (not for medical use yet). Test usability and user experience.',
                completed: false
            },
            {
                day: 7,
                title: 'Find a Clinical Advisor or Partner',
                description: 'Recruit a doctor, nurse, or healthcare professional as an advisor. Their expertise and credibility will be critical for validation and funding.',
                completed: false
            }
        ],

        'education': [
            {
                day: 1,
                title: 'Define Learning Outcomes & Audience',
                description: 'What specific skill or knowledge will students gain? Who are they (age, background, goals)? What makes this different from existing courses?',
                completed: false
            },
            {
                day: 2,
                title: 'Interview 10 Potential Students',
                description: 'Find your target learners. Ask: What are they trying to learn? What\'s blocking them? What courses have they tried? What would they pay?',
                completed: false
            },
            {
                day: 3,
                title: 'Review Competitor Courses',
                description: 'Take 2-3 similar courses on Udemy, Coursera, or YouTube. Note what works, what\'s confusing, and what\'s missing. Find your unique angle.',
                completed: false
            },
            {
                day: 4,
                title: 'Create a Course Outline & Sample Lesson',
                description: 'Outline your full curriculum (modules, lessons). Record one sample lesson (10-15 min). Share with target students for feedback.',
                completed: false
            },
            {
                day: 5,
                title: 'Pre-Sell to 10-20 Students',
                description: 'Offer early-bird pricing (50% off) for students who commit before the course is done. Use Gumroad, Teachable, or email. Aim for 10+ signups.',
                completed: false
            },
            {
                day: 6,
                title: 'Teach a Live Cohort (Beta)',
                description: 'Run a live beta version with your early students. Get real-time feedback on what\'s working and what needs improvement.',
                completed: false
            },
            {
                day: 7,
                title: 'Collect Testimonials & Measure Outcomes',
                description: 'Did students achieve the learning outcome? Would they recommend it? Collect testimonials. Measure completion rate. Refine based on data.',
                completed: false
            }
        ],

        'fintech': [
            {
                day: 1,
                title: 'Research Financial Regulations',
                description: 'Understand licensing requirements (money transmitter, investment advisor, etc.), compliance (KYC/AML), and partnerships needed (banking, payments).',
                completed: false
            },
            {
                day: 2,
                title: 'Interview 15 Target Users',
                description: 'Talk to people who would use your financial product. Understand their current solution, trust concerns, and willingness to switch financial providers.',
                completed: false
            },
            {
                day: 3,
                title: 'Analyze Incumbent Solutions',
                description: 'Use existing financial products (banks, Venmo, Robinhood, etc.). Document fees, UX friction points, and customer pain points from reviews.',
                completed: false
            },
            {
                day: 4,
                title: 'Build Trust & Security Plan',
                description: 'Outline how you\'ll build trust: bank-level security, insurance (FDIC), transparent fees, privacy policy. Trust is everything in fintech.',
                completed: false
            },
            {
                day: 5,
                title: 'Create a Landing Page With Waitlist',
                description: 'Build a page explaining your solution, security measures, and benefits. Add email signup. Validate demand before building complex financial infrastructure.',
                completed: false
            },
            {
                day: 6,
                title: 'Talk to Potential Banking Partners',
                description: 'Reach out to banking-as-a-service providers (Stripe Treasury, Synapse, etc.) or local credit unions. Understand partnership requirements and costs.',
                completed: false
            },
            {
                day: 7,
                title: 'Map Regulatory & Launch Timeline',
                description: 'Based on regulatory research, create a realistic timeline to launch. Factor in compliance, partnerships, and capital requirements. Decide if it\'s viable.',
                completed: false
            }
        ],

        'content-media': [
            {
                day: 1,
                title: 'Define Your Niche & Content Format',
                description: 'What specific topic/niche? Who is your audience? What format (blog, video, podcast, newsletter)? Be as specific as possible.',
                completed: false
            },
            {
                day: 2,
                title: 'Research Your Target Audience',
                description: 'Join communities where your audience hangs out (subreddits, Discord, Facebook groups). Understand what content they consume and share.',
                completed: false
            },
            {
                day: 3,
                title: 'Analyze Top Creators in Your Niche',
                description: 'Study 5-10 successful creators. What makes their content work? What\'s their angle? What topics get the most engagement? Find gaps.',
                completed: false
            },
            {
                day: 4,
                title: 'Create Your First 3 Pieces of Content',
                description: 'Publish 3 pieces of your best work. Focus on quality and value, not perfection. Share in relevant communities and track engagement.',
                completed: false
            },
            {
                day: 5,
                title: 'Engage With Your Audience',
                description: 'Respond to every comment. Ask for feedback. Join conversations in your niche. Build relationships, not just follower counts.',
                completed: false
            },
            {
                day: 6,
                title: 'Test Monetization Willingness',
                description: 'Offer something of value (paid newsletter tier, course, membership) even with a small audience. See if anyone converts.',
                completed: false
            },
            {
                day: 7,
                title: 'Analyze Metrics & Double Down',
                description: 'Review what content resonated most. What topics? What formats? What distribution channels? Double down on what\'s working.',
                completed: false
            }
        ],

        'service': [
            {
                day: 1,
                title: 'Define Your Service & Ideal Client',
                description: 'What specific service will you offer? Who is your ideal client (industry, company size, budget)? Define your positioning.',
                completed: false
            },
            {
                day: 2,
                title: 'Reach Out to 20 Potential Clients',
                description: 'Cold email or LinkedIn outreach to companies that match your ideal client profile. Offer free consultation to understand their needs.',
                completed: false
            },
            {
                day: 3,
                title: 'Conduct 5 Discovery Calls',
                description: 'Talk to interested prospects. Understand their pain points, budget, and current solutions. Don\'t pitch yet - just listen and learn.',
                completed: false
            },
            {
                day: 4,
                title: 'Package & Price Your Service',
                description: 'Based on conversations, create 2-3 service packages with clear deliverables and pricing. Make it easy for clients to say yes.',
                completed: false
            },
            {
                day: 5,
                title: 'Create a Simple Portfolio/Website',
                description: 'Build a one-page site with your services, process, pricing, and how to book. Include case studies or past work if available.',
                completed: false
            },
            {
                day: 6,
                title: 'Close Your First Paying Client',
                description: 'Go back to your discovery call prospects. Present your packages. Aim to close at least one client, even at a discounted rate.',
                completed: false
            },
            {
                day: 7,
                title: 'Deliver & Collect Testimonial',
                description: 'Over-deliver for your first client. Collect a detailed testimonial and ask for referrals. Use this to build credibility for client #2.',
                completed: false
            }
        ],

        'general': generateGenericActionPlan()
    };

    return plans[type];
}
