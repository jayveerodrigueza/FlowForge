-- Seed initial data for development

-- Create test user
INSERT INTO auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  '550e8400-e29b-41d4-a716-446655440000',
  'authenticated',
  'authenticated',
  'dev@example.com',
  crypt('password123', gen_salt('bf')),
  CURRENT_TIMESTAMP,
  '{"provider":"email","providers":["email"]}',
  '{}',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
)
ON CONFLICT (id) DO NOTHING;

-- Create user profile
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  '550e8400-e29b-41d4-a716-446655440000',
  'dev@example.com',
  'Development User',
  'admin'
)
ON CONFLICT (id) DO NOTHING;

-- Create test workspace
INSERT INTO public.workspaces (name, slug, description, owner_id)
VALUES (
  'Development Workspace',
  'dev-workspace',
  'Workspace for testing and development',
  '550e8400-e29b-41d4-a716-446655440000'
)
ON CONFLICT (slug) DO NOTHING;

-- Get the workspace ID for subsequent inserts
WITH workspace_data AS (
  SELECT id FROM public.workspaces WHERE slug = 'dev-workspace' LIMIT 1
)

INSERT INTO public.api_collections (workspace_id, name, description, created_by)
SELECT
  workspace_data.id,
  'Sample API Collection',
  'A sample collection with test API endpoints',
  '550e8400-e29b-41d4-a716-446655440000'
FROM workspace_data
ON CONFLICT DO NOTHING;

-- Add sample API requests
WITH collection_data AS (
  SELECT id FROM public.api_collections
  WHERE name = 'Sample API Collection'
  LIMIT 1
)
INSERT INTO public.api_requests (collection_id, name, method, url, headers, query_params)
SELECT
  collection_data.id,
  'Get Users',
  'GET',
  'https://api.example.com/users',
  '{"Authorization": "Bearer token123"}',
  '{"limit": "10"}'
FROM collection_data
ON CONFLICT DO NOTHING;

-- Add sample webhook
WITH workspace_data AS (
  SELECT id FROM public.workspaces WHERE slug = 'dev-workspace' LIMIT 1
)
INSERT INTO public.webhooks (workspace_id, name, url, secret_key, created_by)
SELECT
  workspace_data.id,
  'Test Webhook',
  'http://localhost:7000/webhook',
  'webhook-secret-key-' || gen_random_uuid()::text,
  '550e8400-e29b-41d4-a716-446655440000'
FROM workspace_data
ON CONFLICT DO NOTHING;
