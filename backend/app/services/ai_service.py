from sqlalchemy.orm import Session

from app.schemas.business import BusinessRequest
from app.models.business import Business
from app.services.fireworks_service import ask_llm


def generate_business(data: BusinessRequest, db: Session):

    # -----------------------------
    # Business Plan
    # -----------------------------
    business_prompt = f"""
You are an expert startup consultant.

Generate a professional Business Plan.

Business Name: {data.business_name}
Industry: {data.industry}
Country: {data.country}
Target Audience: {data.audience}

Description:
{data.description}

Include:

Executive Summary

Problem

Solution

Target Market

Revenue Model

Pricing

Marketing Strategy

Competitor Analysis

SWOT Analysis

Growth Roadmap
"""

    # -----------------------------
    # Landing Page
    # -----------------------------
    landing_prompt = f"""
Create a professional Landing Page.

Business:
{data.business_name}

Include:

Hero Title

Subtitle

Features

Benefits

Call To Action

FAQ

Footer
"""

    # -----------------------------
    # Marketing
    # -----------------------------
    marketing_prompt = f"""
Generate a marketing strategy.

Business:
{data.business_name}

Include:

SEO

Google Ads

Facebook Ads

LinkedIn

Email Marketing

Content Strategy

Budget

90 Day Plan
"""

    # -----------------------------
    # Social Posts
    # -----------------------------
    social_prompt = f"""
Generate social media posts.

Business:
{data.business_name}

Create:

LinkedIn

Facebook

Instagram

Twitter/X

TikTok

Hashtags
"""

    # -----------------------------
    # Email Campaign
    # -----------------------------
    email_prompt = f"""
Generate an email campaign.

Business:
{data.business_name}

Include:

Welcome Email

Follow Up

Sales Email

Newsletter
"""

    # -----------------------------
    # Pitch Deck
    # -----------------------------
    pitch_prompt = f"""
Generate an investor pitch deck.

Business:
{data.business_name}

Include:

Problem

Solution

Market

Business Model

Competition

Go To Market

Financial Projection

Investment Ask
"""

    try:

        business_plan = ask_llm(business_prompt)

        landing_page = ask_llm(landing_prompt)

        marketing_plan = ask_llm(marketing_prompt)

        social_posts = ask_llm(social_prompt)

        email_campaign = ask_llm(email_prompt)

        pitch_deck = ask_llm(pitch_prompt)

    except Exception:

        business_plan = f"""
Business Name:
{data.business_name}

Industry:
{data.industry}

Country:
{data.country}

Audience:
{data.audience}

Summary

{data.description}

Revenue Model

• Subscription
• Premium Services
• Enterprise
"""

        landing_page = f"""
Hero Title

Welcome to {data.business_name}

Subtitle

AI Powered Business

Features

• AI
• Automation
• Growth

CTA

Start Today
"""

        marketing_plan = f"""
SEO

Google Ads

Facebook Ads

LinkedIn

Email Marketing

Target Audience

{data.audience}
"""

        social_posts = f"""
LinkedIn

Introducing {data.business_name}

Facebook

Grow your business today!

Instagram

Innovation starts here.

#AI #Business
"""

        email_campaign = f"""
Subject:
Welcome to {data.business_name}

Hello,

Thank you for choosing us.

Regards,
Datapoch
"""

        pitch_deck = f"""
Problem

Current market problems.

Solution

{data.business_name}

Market

Global

Business Model

Subscription

Investment Ask

$500,000
"""

    business = Business(

        business_name=data.business_name,
        industry=data.industry,
        country=data.country,
        audience=data.audience,
        description=data.description,

        business_plan=business_plan,
        landing_page=landing_page,
        marketing_plan=marketing_plan,
        social_posts=social_posts,
        email_campaign=email_campaign,
        pitch_deck=pitch_deck,

    )

    db.add(business)
    db.commit()
    db.refresh(business)

    return {

        "id": business.id,

        "business_plan": business_plan,
        "landing_page": landing_page,
        "marketing_plan": marketing_plan,
        "social_posts": social_posts,
        "email_campaign": email_campaign,
        "pitch_deck": pitch_deck,

    }