import { http, HttpResponse } from 'msw'
import { faker } from '@faker-js/faker'

// User credentials and roles
const credentials = {
  admin_demo: { password: 'admin123', role: 'ADMIN', displayName: 'Administrator' },
  state_demo: { password: 'state123', role: 'STATE_OFFICER', displayName: 'State Officer' },
  district_demo: { password: 'district123', role: 'DISTRICT_OFFICER', displayName: 'District Officer' },
  ngo_demo: { password: 'ngo123', role: 'NGO_USER', displayName: 'NGO Worker' },
  public_demo: { password: 'public123', role: 'PUBLIC_VIEWER', displayName: 'Public Viewer' }
}

// Generate sample FRA claims data
const generateClaims = (count: number = 50) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `fra_${i + 1}`,
    type: faker.helpers.arrayElement(['IFR', 'CR', 'CFR']),
    status: faker.helpers.arrayElement(['Pending', 'Verified', 'Approved', 'Rejected']),
    holderName: faker.person.fullName(),
    village: faker.location.city(),
    district: faker.helpers.arrayElement(['Bhopal', 'Indore', 'Raipur', 'Cuttack']),
    state: faker.helpers.arrayElement(['Madhya Pradesh', 'Odisha', 'Tripura', 'Telangana']),
    area: faker.number.float({ min: 0.5, max: 10, fractionDigits: 2 }),
    submissionDate: faker.date.past().toISOString(),
    coordinates: [
      faker.location.longitude({ min: 75, max: 85 }),
      faker.location.latitude({ min: 18, max: 28 })
    ],
    priority: faker.number.int({ min: 1, max: 10 }),
    waterIndex: faker.number.float({ min: 0, max: 1, fractionDigits: 2 }),
    schemes: faker.helpers.arrayElements(['Jal Jeevan Mission', 'MGNREGA', 'PM-KISAN', 'DAJGUA'], { min: 1, max: 3 })
  }))
}

const claims = generateClaims()

// Generate DSS recommendations
const generateDSSRecommendations = () => {
  return claims.slice(0, 20).map(claim => ({
    villageId: claim.id,
    villageName: claim.village,
    priority: claim.priority,
    recommendations: [
      {
        scheme: 'Jal Jeevan Mission',
        priority: claim.waterIndex < 0.5 ? 'High' : 'Medium',
        rationale: 'Low water access identified',
        beneficiaries: faker.number.int({ min: 50, max: 200 }),
        estimatedCost: faker.number.int({ min: 100000, max: 500000 })
      },
      {
        scheme: 'MGNREGA',
        priority: claim.priority > 7 ? 'High' : 'Low',
        rationale: 'Employment opportunities needed',
        beneficiaries: faker.number.int({ min: 30, max: 150 }),
        estimatedCost: faker.number.int({ min: 200000, max: 800000 })
      }
    ]
  }))
}

const dssRecommendations = generateDSSRecommendations()

export const handlers = [
  // Authentication
  http.post('/api/auth/login', async ({ request }) => {
    const { username, password } = await request.json() as { username: string; password: string }
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const user = credentials[username as keyof typeof credentials]
    
    if (user && user.password === password) {
      const token = `mock_jwt_${username}_${Date.now()}`
      return HttpResponse.json({
        success: true,
        role: user.role,
        token,
        displayName: user.displayName,
        username
      })
    }
    
    return HttpResponse.json({
      success: false,
      message: 'Invalid credentials'
    }, { status: 401 })
  }),

  // Claims
  http.get('/api/claims', ({ request }) => {
    const url = new URL(request.url)
    const search = url.searchParams.get('search') || ''
    const status = url.searchParams.get('status')
    const type = url.searchParams.get('type')
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = parseInt(url.searchParams.get('limit') || '10')

    let filteredClaims = claims

    // Apply filters
    if (search) {
      filteredClaims = claims.filter(claim => 
        claim.holderName.toLowerCase().includes(search.toLowerCase()) ||
        claim.village.toLowerCase().includes(search.toLowerCase()) ||
        claim.id.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status) {
      filteredClaims = filteredClaims.filter(claim => claim.status === status)
    }

    if (type) {
      filteredClaims = filteredClaims.filter(claim => claim.type === type)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedClaims = filteredClaims.slice(startIndex, endIndex)

    return HttpResponse.json({
      claims: paginatedClaims,
      total: filteredClaims.length,
      page,
      totalPages: Math.ceil(filteredClaims.length / limit)
    })
  }),

  // Individual claim
  http.get('/api/claims/:id', ({ params }) => {
    const claim = claims.find(c => c.id === params.id)
    if (claim) {
      return HttpResponse.json(claim)
    }
    return HttpResponse.json({ error: 'Claim not found' }, { status: 404 })
  }),

  // DSS Recommendations
  http.get('/api/dss/recommendations', ({ request }) => {
    const url = new URL(request.url)
    const village = url.searchParams.get('village')
    const scheme = url.searchParams.get('scheme')

    let filtered = dssRecommendations

    if (village) {
      filtered = filtered.filter(rec => 
        rec.villageName.toLowerCase().includes(village.toLowerCase())
      )
    }

    if (scheme) {
      filtered = filtered.map(rec => ({
        ...rec,
        recommendations: rec.recommendations.filter(r => r.scheme === scheme)
      })).filter(rec => rec.recommendations.length > 0)
    }

    return HttpResponse.json({ recommendations: filtered })
  }),

  // Upload endpoint
  http.post('/api/upload', async ({ request }) => {
    // Simulate upload processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const layerId = `layer_${Date.now()}`
    return HttpResponse.json({
      success: true,
      layerId,
      message: 'File uploaded successfully',
      features: faker.number.int({ min: 10, max: 100 })
    })
  }),

  // Stats/KPIs
  http.get('/api/stats', () => {
    return HttpResponse.json({
      totalClaims: claims.length,
      pattalHolders: claims.filter(c => c.status === 'Approved').length,
      titlesGranted: claims.filter(c => c.status === 'Approved').length,
      villagesMapped: new Set(claims.map(c => c.village)).size,
      schemesLayered: 4,
      claimsByType: {
        IFR: claims.filter(c => c.type === 'IFR').length,
        CR: claims.filter(c => c.type === 'CR').length,
        CFR: claims.filter(c => c.type === 'CFR').length
      },
      claimsByStatus: {
        Pending: claims.filter(c => c.status === 'Pending').length,
        Verified: claims.filter(c => c.status === 'Verified').length,
        Approved: claims.filter(c => c.status === 'Approved').length,
        Rejected: claims.filter(c => c.status === 'Rejected').length
      }
    })
  }),

  // Search
  http.get('/api/search', ({ request }) => {
    const url = new URL(request.url)
    const query = url.searchParams.get('q') || ''
    
    if (!query) {
      return HttpResponse.json({ results: [] })
    }

    const results = claims
      .filter(claim => 
        claim.holderName.toLowerCase().includes(query.toLowerCase()) ||
        claim.village.toLowerCase().includes(query.toLowerCase()) ||
        claim.id.toLowerCase().includes(query.toLowerCase())
      )
      .slice(0, 10)
      .map(claim => ({
        id: claim.id,
        type: 'claim',
        title: `${claim.holderName} - ${claim.village}`,
        subtitle: `${claim.type} Claim • ${claim.status}`,
        coordinates: claim.coordinates
      }))

    return HttpResponse.json({ results })
  }),

  // Translations
  http.get('/api/translations/:lang', ({ params }) => {
    // Return basic translations - in a real app this would come from a database
    const translations = {
      en: { common: { loading: 'Loading...', save: 'Save', cancel: 'Cancel' } },
      hi: { common: { loading: 'लोड हो रहा है...', save: 'सेव करें', cancel: 'रद्द करें' } },
      od: { common: { loading: 'ଲୋଡ୍ ହେଉଛି...', save: 'ସେଭ୍ କରନ୍ତୁ', cancel: 'ବାତିଲ୍ କରନ୍ତୁ' } }
    }
    
    return HttpResponse.json(translations[params.lang as keyof typeof translations] || translations.en)
  })
]