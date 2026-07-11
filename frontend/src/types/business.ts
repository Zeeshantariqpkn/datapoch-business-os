export interface BusinessRequest {
  business_name: string;
  industry: string;
  country: string;
  audience: string;
  description: string;
}

export interface BusinessResponse {
  id: number;

  business_plan: string;

  landing_page: string;

  marketing_plan: string;

  social_posts: string;

  email_campaign: string;

  pitch_deck: string;
}