-- Add color_palette column to wedding_details table
ALTER TABLE public.wedding_details 
ADD COLUMN IF NOT EXISTS color_palette JSONB DEFAULT '["#9575bf", "#d1b8f0", "#c4a0d4", "#f0ebf8", "#ffffff", "#c9a96e"]'::jsonb;
