-- TypeScript seed script
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL || 'http://127.0.0.1:54321'
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

const supabase = createClient(supabaseUrl, supabaseKey)

async function seed() {
  console.log('🌱 Seeding development data...\n')

  try {
    // Create test user
    const { data: userData, error: userError } = await supabase.auth.admin.createUser({
      email: 'dev@example.com',
      password: 'password123',
      email_confirm: true,
    })

    if (userError && userError.message !== 'User already exists') {
      throw userError
    }

    const userId = userData?.user?.id || '550e8400-e29b-41d4-a716-446655440000'
    console.log(`✅ User created: ${userId}`)

    // Create user profile
    const { error: profileError } = await supabase.from('users').upsert({
      id: userId,
      email: 'dev@example.com',
      full_name: 'Development User',
      role: 'admin',
    })

    if (profileError) throw profileError
    console.log('✅ User profile created')

    // Create workspace
    const { data: workspaceData, error: workspaceError } = await supabase
      .from('workspaces')
      .insert({
        name: 'Development Workspace',
        slug: 'dev-workspace',
        description: 'Workspace for testing and development',
        owner_id: userId,
      })
      .select()

    if (workspaceError) throw workspaceError
    const workspaceId = workspaceData?.[0]?.id
    console.log(`✅ Workspace created: ${workspaceId}`)

    // Create API collection
    const { data: collectionData, error: collectionError } = await supabase
      .from('api_collections')
      .insert({
        workspace_id: workspaceId,
        name: 'Sample API Collection',
        description: 'A sample collection with test API endpoints',
        created_by: userId,
      })
      .select()

    if (collectionError) throw collectionError
    const collectionId = collectionData?.[0]?.id
    console.log(`✅ API collection created: ${collectionId}`)

    // Create sample API request
    const { error: requestError } = await supabase.from('api_requests').insert({
      collection_id: collectionId,
      name: 'Get Users',
      method: 'GET',
      url: 'https://api.example.com/users',
      headers: { Authorization: 'Bearer token123' },
      query_params: { limit: '10' },
    })

    if (requestError) throw requestError
    console.log('✅ Sample API request created')

    // Create sample webhook
    const { error: webhookError } = await supabase.from('webhooks').insert({
      workspace_id: workspaceId,
      name: 'Test Webhook',
      url: 'http://localhost:7000/webhook',
      secret_key: `webhook-secret-${Date.now()}`,
      created_by: userId,
    })

    if (webhookError) throw webhookError
    console.log('✅ Sample webhook created')

    console.log('\n✨ Seeding complete!\n')
  } catch (error) {
    console.error('❌ Seeding failed:', error)
    process.exit(1)
  }
}

seed()
