const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const User = require('./models/User');
const Author = require('./models/Author');
const Category = require('./models/Category');
const Tag = require('./models/Tag');
const Post = require('./models/Post');
const { calculateReadingTime } = require('./utils/readingTime');

const seedData = async () => {
  try {
    console.log('[Seed] Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('[Seed] Connected to database');

    // Clear existing data
    console.log('[Seed] Clearing existing records...');
    await Promise.all([
      User.deleteMany(),
      Author.deleteMany(),
      Category.deleteMany(),
      Tag.deleteMany(),
      Post.deleteMany(),
    ]);

    // 1. Create Admin Account
    console.log('[Seed] Creating admin account...');
    const adminUser = await User.create({
      name: 'Sarah Connor (Admin)',
      email: 'admin@blogcms.com',
      password: 'adminPassword123!',
      role: 'admin',
    });
    console.log(`[Seed] Admin created: ${adminUser.email} (Password: adminPassword123!)`);

    // 2. Create Authors (3)
    console.log('[Seed] Creating authors...');
    const authors = await Author.create([
      {
        name: 'Alex Rivera',
        slug: 'alex-rivera',
        bio: 'Principal Software Architect specializing in distributed systems, modern web architecture, and cloud-native scalable infrastructure.',
        profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        socialLinks: {
          twitter: 'https://twitter.com',
          github: 'https://github.com',
          linkedin: 'https://linkedin.com',
          website: 'https://alexrivera.dev',
        },
      },
      {
        name: 'Dr. Evelyn Vance',
        slug: 'dr-evelyn-vance',
        bio: 'AI researcher and developer advocate exploring generative models, transformer systems, and human-computer cognitive interaction.',
        profileImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
        socialLinks: {
          twitter: 'https://twitter.com',
          github: 'https://github.com',
          linkedin: 'https://linkedin.com',
          website: 'https://evelynvance.ai',
        },
      },
      {
        name: 'Marcus Sterling',
        slug: 'marcus-sterling',
        bio: 'Senior Design Systems Lead and accessibility evangelist passionate about crafting pixel-perfect, accessible user interfaces.',
        profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        socialLinks: {
          twitter: 'https://twitter.com',
          github: 'https://github.com',
          linkedin: 'https://linkedin.com',
          website: 'https://marcussterling.design',
        },
      },
    ]);

    // 3. Create Categories (5)
    console.log('[Seed] Creating categories...');
    const categories = await Category.create([
      {
        name: 'Engineering & Architecture',
        slug: 'engineering-architecture',
        description: 'Deep dives into microservices, scalable distributed backends, system patterns, and resilience engineering.',
      },
      {
        name: 'Artificial Intelligence',
        slug: 'artificial-intelligence',
        description: 'Applied machine learning, generative models, LLM agents, and ethical AI development workflows.',
      },
      {
        name: 'Cloud & DevOps',
        slug: 'cloud-devops',
        description: 'Kubernetes orchestration, serverless paradigms, CI/CD observability, and infrastructure as code.',
      },
      {
        name: 'UI/UX & Design Systems',
        slug: 'ui-ux-design-systems',
        description: 'Design tokens, accessible interaction design, high-performance web components, and frontend styling.',
      },
      {
        name: 'Web Development',
        slug: 'web-development',
        description: 'Modern JavaScript, React, Node.js internals, full-stack optimizations, and browser performance.',
      },
    ]);

    // 4. Create Tags (10)
    console.log('[Seed] Creating tags...');
    const tags = await Tag.create([
      { name: 'React', slug: 'react' },
      { name: 'Node.js', slug: 'node-js' },
      { name: 'System Design', slug: 'system-design' },
      { name: 'Microservices', slug: 'microservices' },
      { name: 'TypeScript', slug: 'typescript' },
      { name: 'AI & LLMs', slug: 'ai-llms' },
      { name: 'Tailwind CSS', slug: 'tailwind-css' },
      { name: 'MongoDB', slug: 'mongodb' },
      { name: 'Performance', slug: 'performance' },
      { name: 'DevOps', slug: 'devops' },
    ]);

    // Helper maps
    const tagMap = tags.reduce((acc, t) => ({ ...acc, [t.slug]: t._id }), {});
    const catMap = categories.reduce((acc, c) => ({ ...acc, [c.slug]: c._id }), {});

    // 5. Create 10 Sample Blog Posts
    console.log('[Seed] Creating 10 sample posts...');

    const postsData = [
      {
        title: 'Architecting Resilient Distributed Systems in 2026',
        slug: 'architecting-resilient-distributed-systems-2026',
        excerpt: 'A comprehensive engineering guide on fault tolerance, graceful degradation, circuit breakers, and event-driven consistency in microservices.',
        content: `
<h2>The Shift Toward Resilient Distributed Systems</h2>
<p>Modern cloud computing has evolved far beyond simple multi-tier server architectures. Today's applications must withstand regional cloud outages, network partitions, and unpredictable burst traffic without catastrophic failure.</p>
<h3>1. Implementing Circuit Breakers</h3>
<p>Circuit breakers protect downstream dependencies from being swamped when failing. When error thresholds cross the 50% boundary over a 10-second rolling window, requests fail fast with fallback caches.</p>
<blockquote>"The first rule of distributed systems is: assume every network call will eventually fail, timeout, or return corrupted data."</blockquote>
<h3>2. Event-Driven Eventual Consistency</h3>
<p>Rather than synchronous 2-phase commit transactions that lock tables across networks, modern platforms utilize append-only event logs with idempotent consumers to achieve eventual consistency.</p>
<pre><code>// Pseudocode circuit breaker state check
if (circuitBreaker.isOpen()) {
  return cachedFallbackResponse();
}
return await executeRemoteCall();</code></pre>
<h3>Conclusion</h3>
<p>By designing with failure as a first-class citizen, systems maintain high availability and customer trust even during cascading upstream failures.</p>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
        author: authors[0]._id,
        category: catMap['engineering-architecture'],
        tags: [tagMap['system-design'], tagMap['microservices'], tagMap['node-js']],
        status: 'published',
        isFeatured: true,
        views: 4520,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
        seoTitle: 'Architecting Resilient Distributed Systems | Blog CMS',
        seoDescription: 'Master fault tolerance, circuit breakers, and distributed resilience patterns in modern cloud architectures.',
      },
      {
        title: 'Building Production Autonomous Agents with Tool Calling',
        slug: 'building-production-autonomous-agents-tool-calling',
        excerpt: 'How to structure agentic loops, sandboxed execution environments, memory state machines, and reliable schema validations.',
        content: `
<h2>The Evolution from Chatbots to Autonomous Agents</h2>
<p>Large Language Models are no longer simply autocomplete text engines. By giving models deterministic tools—file systems, web search, code compilation, and database queries—they become problem-solving agents.</p>
<h3>Core Loop Architecture</h3>
<p>An agent operates within a structured feedback loop:</p>
<ol>
  <li><strong>Perception:</strong> Read user intent and inspect runtime environment state.</li>
  <li><strong>Reasoning:</strong> Plan multi-step actions and choose suitable tools.</li>
  <li><strong>Execution:</strong> Invoke tool with strictly validated JSON arguments.</li>
  <li><strong>Reflection:</strong> Analyze stdout, stderr, or tool feedback to iterate.</li>
</ol>
<blockquote>"Tool validation with strict schemas is the single most important factor preventing hallucinated parameters in production agent pipelines."</blockquote>
<h3>Ensuring Sandboxed Execution</h3>
<p>Never run untrusted agent-generated code directly on host machines. Use ephemeral containers or WebAssembly runtimes with network egress boundaries.</p>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
        author: authors[1]._id,
        category: catMap['artificial-intelligence'],
        tags: [tagMap['ai-llms'], tagMap['typescript'], tagMap['node-js']],
        status: 'published',
        isFeatured: true,
        views: 3890,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
        seoTitle: 'Production Autonomous Agents with Tool Calling | Blog CMS',
        seoDescription: 'Build reliable autonomous agents using tool calling, loop state machines, and sandboxing.',
      },
      {
        title: 'Crafting Accessible Design Tokens in Modern Component Libraries',
        slug: 'crafting-accessible-design-tokens-modern-component-libraries',
        excerpt: 'How to define semantic design tokens for color, typography, elevation, and spacing that automatically adapt across light, dark, and high-contrast modes.',
        content: `
<h2>Why Raw Hex Codes Hurt Scaling Teams</h2>
<p>Hardcoding hex colors like <code>#3b82f6</code> across hundreds of CSS files leads to fragmented interfaces and painful dark-mode refactors. Design tokens introduce an abstraction layer.</p>
<h3>The Three Token Tiers</h3>
<ul>
  <li><strong>Global Tokens:</strong> <code>blue-500: #3b82f6</code></li>
  <li><strong>Semantic Tokens:</strong> <code>color-primary-action: var(--blue-500)</code></li>
  <li><strong>Component Tokens:</strong> <code>button-primary-bg: var(--color-primary-action)</code></li>
</ul>
<blockquote>"Accessibility cannot be an afterthought bolted on before launch. When contrast ratios are embedded into semantic tokens, accessibility is guaranteed by default."</blockquote>
<p>WCAG 2.2 AA requires at least 4.5:1 contrast for regular text. Structuring tokens ensures this ratio holds true in all themes.</p>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
        author: authors[2]._id,
        category: catMap['ui-ux-design-systems'],
        tags: [tagMap['tailwind-css'], tagMap['react']],
        status: 'published',
        isFeatured: true,
        views: 2950,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8),
        seoTitle: 'Accessible Design Tokens Guide | Blog CMS',
        seoDescription: 'Learn how to architect semantic design tokens for accessible light, dark, and high contrast themes.',
      },
      {
        title: 'Mastering MongoDB Indexing Strategies for Billion-Record Datasets',
        slug: 'mastering-mongodb-indexing-strategies-billion-records',
        excerpt: 'Compound indexes, partial filter indexes, ESR rule, and memory-resident working sets to keep queries sub-millisecond at scale.',
        content: `
<h2>The Mechanics of B-Tree Indexes</h2>
<p>When database queries degrade from 5ms to 1200ms, the culprit is almost always missing or poorly ordered compound indexes resulting in full collection scans (COLLSCAN).</p>
<h3>The ESR (Equality, Sort, Range) Golden Rule</h3>
<p>When designing compound indexes for queries with multiple filters and sort orders, always index keys in this sequence:</p>
<ol>
  <li><strong>Equality:</strong> Exact match fields (e.g. <code>status</code>, <code>tenantId</code>)</li>
  <li><strong>Sort:</strong> Fields used in the <code>.sort()</code> clause (e.g. <code>publishedAt: -1</code>)</li>
  <li><strong>Range:</strong> Fields with operators like <code>$gt</code>, <code>$in</code>, or <code>$regex</code></li>
</ol>
<blockquote>"By matching the ESR rule, MongoDB can satisfy both filtering and sorting directly from the B-Tree without in-memory sorting operations."</blockquote>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1200&q=80',
        author: authors[0]._id,
        category: catMap['engineering-architecture'],
        tags: [tagMap['mongodb'], tagMap['performance'], tagMap['system-design']],
        status: 'published',
        isFeatured: false,
        views: 5120,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10),
        seoTitle: 'MongoDB Indexing Strategies for Big Data | Blog CMS',
        seoDescription: 'Learn the ESR rule, compound indexes, and query optimization patterns for massive MongoDB collections.',
      },
      {
        title: 'React 19 Server Actions vs Traditional REST APIs: An Objective Benchmark',
        slug: 'react-19-server-actions-vs-traditional-rest-apis',
        excerpt: 'We measured latency, bundle size overhead, cache invalidation ergonomics, and developer velocity across 5 real-world scenarios.',
        content: `
<h2>The Paradigm Shift in Full-Stack React</h2>
<p>React Server Components and Server Actions change how client applications communicate with server logic by enabling direct asynchronous function calls executed on the server.</p>
<h3>Benchmark Methodology</h3>
<p>We created two identical full-stack implementations: one using Express REST endpoints with Axios, and one using native Server Actions.</p>
<h3>Key Findings</h3>
<ul>
  <li><strong>Developer Velocity:</strong> Server actions reduced client boilerplate by 35%.</li>
  <li><strong>Type Safety:</strong> End-to-end TypeScript inference without manual schema syncing.</li>
  <li><strong>Ecosystem Independence:</strong> Traditional REST APIs maintain superior interoperability with external mobile apps and third-party consumers.</li>
</ul>
<blockquote>"For pure web platforms, unified RPC patterns shine. For multi-client ecosystems, REST APIs remain the gold standard."</blockquote>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80',
        author: authors[1]._id,
        category: catMap['web-development'],
        tags: [tagMap['react'], tagMap['typescript'], tagMap['performance']],
        status: 'published',
        isFeatured: false,
        views: 3410,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12),
        seoTitle: 'React 19 Server Actions vs REST APIs | Blog CMS',
        seoDescription: 'Objective comparison between React Server Actions and REST APIs in latency, bundle size, and developer ergonomics.',
      },
      {
        title: 'Zero-Downtime Blue-Green Deployments with Kubernetes and ArgoCD',
        slug: 'zero-downtime-blue-green-deployments-kubernetes-argocd',
        excerpt: 'Step-by-step implementation of automated canary analysis, progressive traffic shifting, and instant rollbacks with GitOps.',
        content: `
<h2>The Fear of Deploying on Friday Afternoon</h2>
<p>Deployments should be routine events, not nail-biting operations. Blue-green deployment patterns eliminate downtime by spinning up a mirrored production environment alongside the active one.</p>
<h3>Automating with Argo Rollouts</h3>
<p>Argo Rollouts provides advanced deployment capabilities to Kubernetes clusters:</p>
<ul>
  <li>Automatic smoke tests run against preview service</li>
  <li>Traffic shifting: 10% -> 25% -> 50% -> 100%</li>
  <li>Prometheus metric analysis checks for 5xx error spikes during warmup</li>
</ul>
<blockquote>"If automated error budgets exceed 0.1%, the deployment rolls back in under 3 seconds without human intervention."</blockquote>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=80',
        author: authors[0]._id,
        category: catMap['cloud-devops'],
        tags: [tagMap['devops'], tagMap['system-design']],
        status: 'published',
        isFeatured: false,
        views: 2180,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14),
        seoTitle: 'Zero-Downtime Blue-Green Deployments | Blog CMS',
        seoDescription: 'Master GitOps continuous delivery with blue-green and canary deployments in Kubernetes.',
      },
      {
        title: 'Micro-Frontend Architectures: Lessons Learned from a High-Traffic Monolith Migration',
        slug: 'micro-frontend-architectures-lessons-learned-migration',
        excerpt: 'Module Federation, shared dependencies, CSS isolation, and organizational trade-offs when breaking apart large frontend codebases.',
        content: `
<h2>When Single Page Apps Become Too Large</h2>
<p>When engineering teams grow beyond 50 developers, continuous coordination around a single frontend repository creates release bottlenecks.</p>
<h3>Module Federation in Vite and Webpack</h3>
<p>Module Federation enables an application to dynamically load remote chunks from independent deployments at runtime.</p>
<h3>Trade-offs to Consider</h3>
<ul>
  <li><strong>Shared Dependency Version Mismatches:</strong> Strict singleton contracts are essential for React and UI contexts.</li>
  <li><strong>Global State Coordination:</strong> Rely on custom events or lightweight pub/sub rather than tightly coupled store singletons.</li>
</ul>
<blockquote>"Do not adopt micro-frontends to solve code architecture problems. Adopt them exclusively to solve team organizational scaling hurdles."</blockquote>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
        author: authors[2]._id,
        category: catMap['web-development'],
        tags: [tagMap['react'], tagMap['typescript'], tagMap['system-design']],
        status: 'published',
        isFeatured: false,
        views: 1870,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18),
        seoTitle: 'Micro-Frontend Architectures Lessons Learned | Blog CMS',
        seoDescription: 'Practical guide to Module Federation, shared state, and migration pitfalls from monolithic frontends.',
      },
      {
        title: 'Fine-Tuning Open Source LLMs on Specialized Domain Data',
        slug: 'fine-tuning-open-source-llms-specialized-domain-data',
        excerpt: 'Using LoRA, QLoRA, and Unsloth to adapt 8B parameter models for legal, medical, and technical codebases with minimal GPU budget.',
        content: `
<h2>Why Retrieval Augmented Generation (RAG) Is Not Always Enough</h2>
<p>While RAG excels at factual document retrieval, specialized terminology, syntactic style, and complex multi-step reasoning benefit immensely from parameter fine-tuning.</p>
<h3>Parameter-Efficient Fine-Tuning (PEFT)</h3>
<p>Instead of updating all 8 billion parameters, Low-Rank Adaptation (LoRA) freezes the original weights and inserts trainable rank decomposition matrices into transformer attention layers.</p>
<h3>QLoRA 4-Bit Quantization</h3>
<p>Using 4-bit NormalFloat (NF4) quantization allows fine-tuning an 8B model on a single consumer GPU with 16GB VRAM, cutting hardware costs by 80%.</p>
<blockquote>"Dataset quality always beats dataset quantity. 1,000 carefully curated instruction pairs outperform 50,000 noisy scraped samples."</blockquote>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        author: authors[1]._id,
        category: catMap['artificial-intelligence'],
        tags: [tagMap['ai-llms'], tagMap['performance']],
        status: 'published',
        isFeatured: false,
        views: 4120,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20),
        seoTitle: 'Fine-Tuning Open Source LLMs with QLoRA | Blog CMS',
        seoDescription: 'Learn how to fine-tune open-weights models like Llama 3 using LoRA, QLoRA, and curated instruction datasets.',
      },
      {
        title: 'Optimizing Critical Web Vitals: Achieving 100 Lighthouse Performance Scores',
        slug: 'optimizing-critical-web-vitals-100-lighthouse-performance',
        excerpt: 'In-depth audit of Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), and Interaction to Next Paint (INP) fixes.',
        content: `
<h2>The Impact of Milliseconds on Conversion Rates</h2>
<p>Studies consistently show that every 100ms decrease in page load speed translates into measurable improvements in engagement and search engine rankings.</p>
<h3>Key Optimizations Implemented</h3>
<ul>
  <li><strong>Image Preloading & Modern Formats:</strong> Using AVIF/WebP with explicit height/width aspect ratios to eliminate layout shifts.</li>
  <li><strong>Font Display Swap:</strong> Zero flash of unstyled content with local font subsetting.</li>
  <li><strong>Non-blocking Hydration:</strong> Splitting JavaScript bundles and deferring non-critical analytics scripts.</li>
</ul>
<blockquote>"Lighthouse scores are not vanity metrics; they directly correlate with real-world user satisfaction and retention."</blockquote>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        author: authors[2]._id,
        category: catMap['web-development'],
        tags: [tagMap['performance'], tagMap['tailwind-css'], tagMap['react']],
        status: 'published',
        isFeatured: false,
        views: 2640,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 25),
        seoTitle: 'Optimizing Critical Web Vitals Guide | Blog CMS',
        seoDescription: 'Step-by-step techniques to achieve perfect Lighthouse scores, sub-second LCP, and zero CLS.',
      },
      {
        title: 'The Future of Cloud Computing: Edge AI and Serverless Containers',
        slug: 'future-of-cloud-computing-edge-ai-serverless-containers',
        excerpt: 'How running inference directly at edge CDN nodes and sub-second container cold starts are reshaping global application delivery.',
        content: `
<h2>Compute Moves Closer to the User</h2>
<p>Transferring gigabytes of sensor or request data to centralized data centers causes unnecessary latency. Edge compute brings inference and transformation to within 15ms of end users worldwide.</p>
<h3>WebAssembly on Edge Workers</h3>
<p>Wasm runtimes allow compiling Rust, Go, and C++ code into lightweight modules that boot in under 5 milliseconds with near-native performance.</p>
<blockquote>"The edge is no longer merely a static caching tier. It is the new distributed runtime engine of the modern internet."</blockquote>
        `,
        featuredImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
        author: authors[0]._id,
        category: catMap['cloud-devops'],
        tags: [tagMap['devops'], tagMap['system-design'], tagMap['performance']],
        status: 'published',
        isFeatured: false,
        views: 3150,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
        seoTitle: 'Future of Cloud: Edge AI & Serverless | Blog CMS',
        seoDescription: 'Explore the convergence of edge computing, WebAssembly workers, and serverless containers.',
      },
    ];

    for (const post of postsData) {
      const readingTime = calculateReadingTime(post.content);
      await Post.create({
        ...post,
        readingTime,
      });
    }

    // Also add 1 Draft post and 1 Scheduled post for full admin test coverage
    await Post.create({
      title: 'Upcoming Trends in Next-Gen Frontend Frameworks (Draft)',
      slug: 'upcoming-trends-in-next-gen-frontend-frameworks',
      excerpt: 'Exploring compilation models, fine-grained reactivity, and server-first architectures in 2027.',
      content: '<p>Draft preview content exploring future compiler improvements...</p>',
      featuredImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      author: authors[2]._id,
      category: catMap['web-development'],
      tags: [tagMap['react'], tagMap['performance']],
      status: 'draft',
      isFeatured: false,
      views: 0,
      publishedAt: null,
      readingTime: 2,
      seoTitle: 'Next-Gen Frontend Frameworks | Draft',
      seoDescription: 'Draft post on future frontend architectures.',
    });

    const futureDate = new Date(Date.now() + 1000 * 60 * 60 * 24 * 2); // 2 days in future
    await Post.create({
      title: 'Scheduled Release: The Quantum Computing Revolution in Cryptography',
      slug: 'scheduled-release-quantum-computing-cryptography',
      excerpt: 'How post-quantum cryptographic primitives like Kyber and Dilithium will safeguard secure communications.',
      content: '<p>Scheduled post awaiting automatic publication cron...</p>',
      featuredImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
      author: authors[0]._id,
      category: catMap['engineering-architecture'],
      tags: [tagMap['system-design']],
      status: 'scheduled',
      scheduledAt: futureDate,
      isFeatured: false,
      views: 0,
      publishedAt: null,
      readingTime: 3,
      seoTitle: 'Post-Quantum Cryptography | Blog CMS',
      seoDescription: 'Scheduled release on post-quantum algorithms.',
    });

    console.log('[Seed] Database seeding completed successfully!');
    console.log('--------------------------------------------------');
    console.log('Admin credentials:');
    console.log('Email:    admin@blogcms.com');
    console.log('Password: adminPassword123!');
    console.log('--------------------------------------------------');

    process.exit(0);
  } catch (error) {
    console.error('[Seed] Seeding failed with error:', error);
    process.exit(1);
  }
};

seedData();
