export interface MeasurementInput {
  bust: number; // chest for men
  waist: number;
  hip: number;
  high_hip?: number;
}

export interface QuizAnswers {
  vein_color: string;
  jewelry_preference: string;
  sun_reaction: string;
}

export interface UserProfileRequest {
  gender?: string;
  measurements?: MeasurementInput;
  quiz_answers?: QuizAnswers;
}

export interface BodyShapeResult {
  shape: string;
  description: string;
  gender?: string;
}


export interface SkinToneResult {
  tone: string;
  description: string;
}

export interface RecommendationItem {
  id: string;
  name: string;
  category: string;
  image_url: string;
  match_reason: string;
  product_url?: string;
  price?: number;
  source?: string;
  color?: string;
}

export interface StyleSuggestion {
  name: string;
  purchase_url: string;
  store_url?: string;
}

export interface StyleRules {
  styles_to_embrace?: string[];
  style_suggestions?: StyleSuggestion[];
  styles_to_avoid?: string[];
  colors_to_embrace?: string[];
  colors_to_avoid?: string[];
}

export interface ProfileResponse {
  body_shape: BodyShapeResult;
  skin_tone: SkinToneResult;
  recommendations: RecommendationItem[];
  products?: RecommendationItem[];
  ai_advice?: string;
  style_rules?: StyleRules;
}

