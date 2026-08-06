export type TemplateCategory =
  'product' | 'marketing' | 'commerce' | 'admin' | 'content' | 'industry' | 'utility'

export interface TemplatePage {
  path: string
  title: string
  description?: string
}

export interface Template {
  id: string
  name: string
  category: TemplateCategory
  description: string
  pages: TemplatePage[]
  features: string[]
  preview: {
    from: string
    to: string
  }
  keyFiles: string[]
}

export interface TemplateFileTree {
  path: string
  type: 'file' | 'directory'
  description?: string
}

export const TEMPLATES: Template[] = [
  {
    id: 'saas',
    name: 'SaaS',
    category: 'product',
    description: 'Modern SaaS landing with pricing, features, and signup flows.',
    pages: [
      { path: '/', title: 'Home', description: 'Hero, features, social proof' },
      { path: '/pricing', title: 'Pricing', description: 'Tiered plans with comparison' },
      { path: '/features', title: 'Features', description: 'Product capabilities grid' },
      { path: '/login', title: 'Login', description: 'Auth entry point' },
      { path: '/dashboard', title: 'Dashboard', description: 'App shell preview' },
    ],
    features: ['Pricing tables', 'Feature grid', 'Testimonials', 'CTA sections', 'Dark mode'],
    preview: { from: '#0ea5e9', to: '#6366f1' },
    keyFiles: [
      'app/page.tsx',
      'app/pricing/page.tsx',
      'components/marketing/hero.tsx',
      'components/marketing/pricing.tsx',
    ],
  },
  {
    id: 'startup',
    name: 'Startup',
    category: 'marketing',
    description: 'Bold startup landing with narrative sections and waitlist capture.',
    pages: [
      { path: '/', title: 'Home', description: 'Story-driven landing' },
      { path: '/about', title: 'About', description: 'Team and mission' },
      { path: '/careers', title: 'Careers', description: 'Open roles list' },
      { path: '/contact', title: 'Contact', description: 'Lead capture form' },
    ],
    features: ['Animated hero', 'Timeline', 'Team grid', 'Newsletter', 'Investor logos'],
    preview: { from: '#f97316', to: '#ec4899' },
    keyFiles: ['app/page.tsx', 'components/sections/hero.tsx', 'components/sections/timeline.tsx'],
  },
  {
    id: 'ai',
    name: 'AI Product',
    category: 'product',
    description: 'AI-native product site with prompt demos and capability showcases.',
    pages: [
      { path: '/', title: 'Home', description: 'AI product positioning' },
      { path: '/playground', title: 'Playground', description: 'Interactive demo' },
      { path: '/docs', title: 'Docs', description: 'API and guides' },
      { path: '/pricing', title: 'Pricing', description: 'Usage-based plans' },
    ],
    features: ['Prompt UI', 'Model cards', 'Code snippets', 'API docs layout', 'Gradient mesh'],
    preview: { from: '#8b5cf6', to: '#06b6d4' },
    keyFiles: [
      'app/page.tsx',
      'app/playground/page.tsx',
      'components/ai/prompt-box.tsx',
      'components/ai/model-card.tsx',
    ],
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    category: 'marketing',
    description: 'Creative portfolio with project gallery and case study layouts.',
    pages: [
      { path: '/', title: 'Home', description: 'Featured work' },
      { path: '/work', title: 'Work', description: 'Project grid' },
      { path: '/work/[slug]', title: 'Case Study', description: 'Project detail' },
      { path: '/about', title: 'About', description: 'Bio and skills' },
    ],
    features: ['Project masonry', 'Case studies', 'Skills bar', 'Contact CTA', 'Minimal nav'],
    preview: { from: '#18181b', to: '#52525b' },
    keyFiles: ['app/page.tsx', 'app/work/page.tsx', 'components/portfolio/project-card.tsx'],
  },
  {
    id: 'agency',
    name: 'Agency',
    category: 'marketing',
    description: 'Digital agency site with services, process, and client showcase.',
    pages: [
      { path: '/', title: 'Home', description: 'Agency positioning' },
      { path: '/services', title: 'Services', description: 'Offerings grid' },
      { path: '/work', title: 'Work', description: 'Client projects' },
      { path: '/contact', title: 'Contact', description: 'Project inquiry' },
    ],
    features: ['Service cards', 'Process steps', 'Client logos', 'Testimonial slider', 'FAQ'],
    preview: { from: '#1e293b', to: '#0f766e' },
    keyFiles: ['app/page.tsx', 'components/agency/services.tsx', 'components/agency/process.tsx'],
  },
  {
    id: 'blog',
    name: 'Blog',
    category: 'content',
    description: 'Content-focused blog with categories, tags, and reading experience.',
    pages: [
      { path: '/', title: 'Home', description: 'Latest posts' },
      { path: '/blog', title: 'Blog', description: 'Post listing' },
      { path: '/blog/[slug]', title: 'Post', description: 'Article layout' },
      { path: '/about', title: 'About', description: 'Author bio' },
    ],
    features: ['MDX support', 'Category filters', 'Reading time', 'Newsletter', 'TOC sidebar'],
    preview: { from: '#fef3c7', to: '#f59e0b' },
    keyFiles: ['app/blog/page.tsx', 'app/blog/[slug]/page.tsx', 'components/blog/post-card.tsx'],
  },
  {
    id: 'ecommerce',
    name: 'Ecommerce',
    category: 'commerce',
    description: 'Product catalog storefront with cart and checkout flow stubs.',
    pages: [
      { path: '/', title: 'Home', description: 'Featured products' },
      { path: '/shop', title: 'Shop', description: 'Product grid' },
      { path: '/product/[slug]', title: 'Product', description: 'PDP layout' },
      { path: '/cart', title: 'Cart', description: 'Shopping cart' },
    ],
    features: ['Product grid', 'Filters', 'Cart drawer', 'Reviews', 'Promo banners'],
    preview: { from: '#059669', to: '#047857' },
    keyFiles: [
      'app/shop/page.tsx',
      'app/product/[slug]/page.tsx',
      'components/commerce/product-card.tsx',
    ],
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    category: 'admin',
    description: 'Analytics dashboard with sidebar navigation and data widgets.',
    pages: [
      { path: '/dashboard', title: 'Overview', description: 'KPI cards and charts' },
      { path: '/dashboard/analytics', title: 'Analytics', description: 'Charts and filters' },
      { path: '/dashboard/settings', title: 'Settings', description: 'Profile and prefs' },
    ],
    features: ['Sidebar nav', 'Stat cards', 'Charts', 'Data tables', 'Command palette'],
    preview: { from: '#0f172a', to: '#334155' },
    keyFiles: [
      'app/dashboard/layout.tsx',
      'app/dashboard/page.tsx',
      'components/dashboard/sidebar.tsx',
      'components/dashboard/stat-card.tsx',
    ],
  },
  {
    id: 'crm',
    name: 'CRM',
    category: 'admin',
    description: 'Customer relationship management with pipeline and contact views.',
    pages: [
      { path: '/crm', title: 'Pipeline', description: 'Deal stages board' },
      { path: '/crm/contacts', title: 'Contacts', description: 'Contact directory' },
      { path: '/crm/deals/[id]', title: 'Deal', description: 'Deal detail' },
    ],
    features: ['Kanban pipeline', 'Contact table', 'Activity feed', 'Notes', 'Quick actions'],
    preview: { from: '#2563eb', to: '#7c3aed' },
    keyFiles: [
      'app/crm/page.tsx',
      'components/crm/pipeline-board.tsx',
      'components/crm/contact-table.tsx',
    ],
  },
  {
    id: 'cms',
    name: 'CMS',
    category: 'admin',
    description: 'Content management admin for pages, media, and publishing.',
    pages: [
      { path: '/cms', title: 'Content', description: 'Content list' },
      { path: '/cms/pages/[id]', title: 'Editor', description: 'Page editor' },
      { path: '/cms/media', title: 'Media', description: 'Asset library' },
    ],
    features: ['Rich editor', 'Media library', 'Draft/publish', 'Slug management', 'Preview'],
    preview: { from: '#4b5563', to: '#111827' },
    keyFiles: ['app/cms/page.tsx', 'components/cms/content-table.tsx', 'components/cms/editor.tsx'],
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    category: 'industry',
    description: 'Restaurant site with menu, reservations, and location info.',
    pages: [
      { path: '/', title: 'Home', description: 'Ambiance and highlights' },
      { path: '/menu', title: 'Menu', description: 'Food and drinks' },
      { path: '/reservations', title: 'Reservations', description: 'Booking form' },
      { path: '/location', title: 'Location', description: 'Map and hours' },
    ],
    features: ['Menu categories', 'Reservation form', 'Gallery', 'Hours widget', 'Chef spotlight'],
    preview: { from: '#78350f', to: '#b45309' },
    keyFiles: ['app/menu/page.tsx', 'components/restaurant/menu-section.tsx'],
  },
  {
    id: 'medical',
    name: 'Medical',
    category: 'industry',
    description: 'Healthcare clinic site with services, providers, and appointments.',
    pages: [
      { path: '/', title: 'Home', description: 'Clinic overview' },
      { path: '/services', title: 'Services', description: 'Medical services' },
      { path: '/providers', title: 'Providers', description: 'Doctor profiles' },
      { path: '/appointments', title: 'Appointments', description: 'Booking flow' },
    ],
    features: [
      'Service cards',
      'Provider profiles',
      'Appointment booking',
      'Insurance info',
      'FAQ',
    ],
    preview: { from: '#0e7490', to: '#0284c7' },
    keyFiles: ['app/services/page.tsx', 'components/medical/provider-card.tsx'],
  },
  {
    id: 'finance',
    name: 'Finance',
    category: 'industry',
    description: 'Fintech landing with trust signals, product tabs, and compliance footer.',
    pages: [
      { path: '/', title: 'Home', description: 'Product overview' },
      { path: '/products', title: 'Products', description: 'Financial products' },
      { path: '/security', title: 'Security', description: 'Trust and compliance' },
      { path: '/signup', title: 'Sign Up', description: 'Account creation' },
    ],
    features: [
      'Trust badges',
      'Product tabs',
      'ROI calculator',
      'Compliance footer',
      'Secure forms',
    ],
    preview: { from: '#064e3b', to: '#065f46' },
    keyFiles: ['app/page.tsx', 'components/finance/product-tabs.tsx'],
  },
  {
    id: 'education',
    name: 'Education',
    category: 'industry',
    description: 'EdTech platform with courses, instructors, and enrollment.',
    pages: [
      { path: '/', title: 'Home', description: 'Platform intro' },
      { path: '/courses', title: 'Courses', description: 'Course catalog' },
      { path: '/courses/[slug]', title: 'Course', description: 'Course detail' },
      { path: '/instructors', title: 'Instructors', description: 'Teacher profiles' },
    ],
    features: [
      'Course cards',
      'Progress bars',
      'Instructor bios',
      'Enrollment CTA',
      'Curriculum accordion',
    ],
    preview: { from: '#4338ca', to: '#7c3aed' },
    keyFiles: ['app/courses/page.tsx', 'components/education/course-card.tsx'],
  },
  {
    id: 'government',
    name: 'Government',
    category: 'industry',
    description: 'Accessible civic portal with services directory and announcements.',
    pages: [
      { path: '/', title: 'Home', description: 'Portal home' },
      { path: '/services', title: 'Services', description: 'Citizen services' },
      { path: '/news', title: 'News', description: 'Announcements' },
      { path: '/contact', title: 'Contact', description: 'Department contacts' },
    ],
    features: ['WCAG patterns', 'Service directory', 'Alert banner', 'Document links', 'Search'],
    preview: { from: '#1e3a8a', to: '#1d4ed8' },
    keyFiles: ['app/services/page.tsx', 'components/gov/service-directory.tsx'],
  },
  {
    id: 'landing',
    name: 'Landing',
    category: 'marketing',
    description: 'Single-page marketing landing optimized for conversion.',
    pages: [{ path: '/', title: 'Landing', description: 'One-page marketing site' }],
    features: ['Hero', 'Benefits', 'Social proof', 'FAQ', 'Footer CTA'],
    preview: { from: '#db2777', to: '#9333ea' },
    keyFiles: ['app/page.tsx', 'components/landing/hero.tsx', 'components/landing/faq.tsx'],
  },
  {
    id: 'authentication',
    name: 'Authentication',
    category: 'utility',
    description: 'Auth flows — login, register, forgot password, and verify email.',
    pages: [
      { path: '/login', title: 'Login', description: 'Sign in form' },
      { path: '/register', title: 'Register', description: 'Create account' },
      { path: '/forgot-password', title: 'Forgot Password', description: 'Reset request' },
      { path: '/verify', title: 'Verify Email', description: 'Email verification' },
    ],
    features: [
      'Split layout',
      'OAuth buttons',
      'Form validation',
      'Password strength',
      'Illustrations',
    ],
    preview: { from: '#312e81', to: '#4f46e5' },
    keyFiles: ['app/login/page.tsx', 'app/register/page.tsx', 'components/auth/auth-form.tsx'],
  },
  {
    id: 'pricing',
    name: 'Pricing',
    category: 'utility',
    description: 'Standalone pricing page with toggle, comparison table, and FAQ.',
    pages: [{ path: '/pricing', title: 'Pricing', description: 'Plans and comparison' }],
    features: [
      'Monthly/yearly toggle',
      'Feature matrix',
      'Enterprise CTA',
      'FAQ',
      'Money-back badge',
    ],
    preview: { from: '#0891b2', to: '#0284c7' },
    keyFiles: [
      'app/pricing/page.tsx',
      'components/pricing/plan-card.tsx',
      'components/pricing/comparison.tsx',
    ],
  },
  {
    id: 'contact',
    name: 'Contact',
    category: 'utility',
    description: 'Contact page with form, office info, and map embed placeholder.',
    pages: [{ path: '/contact', title: 'Contact', description: 'Get in touch' }],
    features: ['Contact form', 'Office cards', 'Map embed', 'Support hours', 'Social links'],
    preview: { from: '#64748b', to: '#334155' },
    keyFiles: ['app/contact/page.tsx', 'components/contact/contact-form.tsx'],
  },
  {
    id: '404',
    name: '404',
    category: 'utility',
    description: 'Not found page with helpful navigation and search suggestion.',
    pages: [{ path: '/404', title: 'Not Found', description: '404 error page' }],
    features: ['Illustration', 'Search input', 'Popular links', 'Home CTA', 'Support link'],
    preview: { from: '#71717a', to: '#3f3f46' },
    keyFiles: ['app/not-found.tsx', 'components/errors/not-found.tsx'],
  },
  {
    id: 'maintenance',
    name: 'Maintenance',
    category: 'utility',
    description: 'Maintenance mode page with countdown and status subscription.',
    pages: [{ path: '/maintenance', title: 'Maintenance', description: 'Site maintenance notice' }],
    features: [
      'Countdown timer',
      'Status message',
      'Email notify',
      'Social links',
      'Minimal branding',
    ],
    preview: { from: '#374151', to: '#6b7280' },
    keyFiles: ['app/maintenance/page.tsx', 'components/maintenance/countdown.tsx'],
  },
]

export function getTemplate(id: string): Template | undefined {
  return TEMPLATES.find((template) => template.id === id)
}

export function getTemplatesByCategory(category: TemplateCategory): Template[] {
  return TEMPLATES.filter((template) => template.category === category)
}

export function getTemplateIds(): string[] {
  return TEMPLATES.map((template) => template.id)
}
