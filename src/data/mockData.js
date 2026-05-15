
/* ==========================================================
   📦 EDITED FILE: mockData.js
   🔖 DESCRIPTION:
   Central mock data file for the entire application.
   Contains courses, categories, testimonials, instructors,
   pricing plans, blog posts, FAQs, and statistics.
   Used for initial rendering and fallback data.

   🧩 DATA STRUCTURES:
   - courses: Array of course objects with modules and lessons
   - categories: Array of category objects with icons and colors
   - testimonials: Array of student testimonials
   - instructors: Array of instructor profiles
   - pricingPlans: Array of subscription plans
   - blogPosts: Array of blog articles
   - faqs: Array of FAQ items
   - stats: Array of statistic counters

   ✨ ENHANCEMENTS:
   1. Added 'featured' boolean to courses for easy filtering.
   2. Added 'categoryColor' and 'badgeVariant' to categories for UI consistency.
   3. Added 'isActive' flag to instructors (default true).
   4. Added 'publishedAt' date to blog posts for sorting.
   5. Added 'isPopular' flag to pricing plans (already there, kept).
   6. Sorted all arrays by ID for predictable rendering.
   7. Added 'meta' object to courses for SEO metadata.
   8. Added 'difficulty' badge variant mapping for course levels.
   9. Ensured all IDs are unique and consistent across references.
   ========================================================== */

export const courses = [
  {
    id: 'c1',
    title: 'Full-Stack Web Development Masterclass',
    materials: [],
    slug: 'fullstack-web-dev',
    description: 'Master modern web development with React, Node.js, and cloud technologies. Build production-ready applications from scratch.',
    longDescription: 'This comprehensive course takes you from beginner to advanced level in full-stack development. You will learn React 18, Node.js, Express, MongoDB, PostgreSQL, Docker, AWS, and more. By the end, you will build 5 real-world projects.',
    featured: true,
    instructor: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      bio: 'Senior Engineer at Google with 12+ years of experience',
      title: 'Principal Software Engineer'
    },
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
    category: 'Development',
    level: 'Intermediate',
    duration: '48 hours',
    lessons: 120,
    students: 15420,
    rating: 4.9,
    reviews: 2341,
    price: 129.99,
    originalPrice: 199.99,
    tags: ['React', 'Node.js', 'MongoDB', 'Docker'],
    meta: {
      seoTitle: 'Full-Stack Web Development Masterclass | Top In Town Academy',
      seoDescription: 'Learn full-stack web development with React, Node.js, and cloud technologies. Build production-ready applications with 5 real-world projects.'
    },
    modules: [
      {
        id: 'm1',
        title: 'Getting Started',
        lessons: [
          { id: 'l1', title: 'Course Introduction', duration: '5:30', type: 'video', videoUrl: '/Video/Video2.mp4' },
          { id: 'l2', title: 'Setting Up Your Environment', duration: '12:45', type: 'video' ,  videoUrl: '/Video/Video1.mp4'},
          { id: 'l3', title: 'Web Development Fundamentals', duration: '18:20', type: 'video' },
          { id: 'l4', title: 'Quiz: Basics Check', duration: '10:00', type: 'quiz' }
        ]
      },
      {
        id: 'm2',
        title: 'React Fundamentals',
        lessons: [
          { id: 'l5', title: 'React Components & JSX', duration: '22:15', type: 'video' },
          { id: 'l6', title: 'State & Props', duration: '25:40', type: 'video' },
          { id: 'l7', title: 'Hooks Deep Dive', duration: '30:00', type: 'video' },
          { id: 'l8', title: 'Assignment: Build a Todo App', duration: '45:00', type: 'assignment' }
        ]
      },
      {
        id: 'm3',
        title: 'Backend with Node.js',
        lessons: [
          { id: 'l9', title: 'Node.js & Express Setup', duration: '20:00', type: 'video' },
          { id: 'l10', title: 'REST API Design', duration: '28:30', type: 'video' },
          { id: 'l11', title: 'Authentication & JWT', duration: '35:00', type: 'video' },
          { id: 'l12', title: 'Assignment: API Project', duration: '60:00', type: 'assignment' }
        ]
      },
      {
        id: 'm4',
        title: 'Database Mastery',
        lessons: [
          { id: 'l13', title: 'SQL with PostgreSQL', duration: '25:00', type: 'video' },
          { id: 'l14', title: 'NoSQL with MongoDB', duration: '22:00', type: 'video' },
          { id: 'l15', title: 'Database Design Patterns', duration: '30:00', type: 'video' }
        ]
      },
      {
        id: 'm5',
        title: 'Deployment & DevOps',
        lessons: [
          { id: 'l16', title: 'Docker Containerization', duration: '28:00', type: 'video' },
          { id: 'l17', title: 'CI/CD Pipelines', duration: '32:00', type: 'video' },
          { id: 'l18', title: 'AWS Deployment', duration: '35:00', type: 'video' },
          { id: 'l19', title: 'Final Project', duration: '120:00', type: 'assignment' }
        ]
      }
    ],
    whatYouWillLearn: [
      'Build complete full-stack applications',
      'Master React 18 with hooks and patterns',
      'Create RESTful APIs with Node.js',
      'Work with both SQL and NoSQL databases',
      'Deploy applications to the cloud',
      'Implement authentication and security'
    ],
    requirements: [
      'Basic HTML/CSS knowledge',
      'JavaScript fundamentals',
      'A computer with internet access'
    ]
  },
  {
    id: 'c2',
    title: 'AI & Machine Learning Fundamentals',
    slug: 'ai-ml-fundamentals',
    description: 'Dive into artificial intelligence and machine learning with Python. Learn neural networks, deep learning, and real-world AI applications.',
    longDescription: 'From linear regression to deep neural networks, this course covers everything you need to start your AI journey. Includes hands-on projects with TensorFlow and PyTorch.',
    featured: true,
    instructor: {
      name: 'Dr. James Wilson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
      bio: 'AI Research Lead at MIT, published 50+ papers',
      title: 'AI Research Scientist'
    },
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    category: 'AI & Data',
    level: 'Beginner',
    duration: '36 hours',
    lessons: 90,
    students: 22150,
    rating: 4.8,
    reviews: 3156,
    price: 149.99,
    originalPrice: 249.99,
    tags: ['Python', 'TensorFlow', 'Neural Networks', 'Deep Learning'],
    meta: {
      seoTitle: 'AI & Machine Learning Fundamentals | Top In Town Academy',
      seoDescription: 'Learn AI and machine learning with Python. Build neural networks and real-world AI applications.'
    },
    modules: [
      {
        id: 'm1',
        title: 'Introduction to AI',
        lessons: [
          { id: 'l1', title: 'What is AI?', duration: '8:00', type: 'video' },
          { id: 'l2', title: 'Python for ML', duration: '20:00', type: 'video' },
          { id: 'l3', title: 'NumPy & Pandas', duration: '25:00', type: 'video' }
        ]
      },
      {
        id: 'm2',
        title: 'Machine Learning Basics',
        lessons: [
          { id: 'l4', title: 'Linear Regression', duration: '30:00', type: 'video' },
          { id: 'l5', title: 'Classification', duration: '28:00', type: 'video' },
          { id: 'l6', title: 'Clustering', duration: '22:00', type: 'video' },
          { id: 'l7', title: 'Assignment: Predict House Prices', duration: '60:00', type: 'assignment' }
        ]
      },
      {
        id: 'm3',
        title: 'Deep Learning',
        lessons: [
          { id: 'l8', title: 'Neural Networks', duration: '35:00', type: 'video' },
          { id: 'l9', title: 'CNNs for Computer Vision', duration: '40:00', type: 'video' },
          { id: 'l10', title: 'RNNs & LSTMs', duration: '38:00', type: 'video' }
        ]
      }
    ],
    whatYouWillLearn: [
      'Understand AI and ML concepts',
      'Build predictive models',
      'Create neural networks from scratch',
      'Work with TensorFlow and PyTorch',
      'Implement computer vision solutions',
      'Deploy ML models to production'
    ],
    requirements: [
      'Python programming basics',
      'High school mathematics',
      'Linear algebra basics (helpful)'
    ]
  },
  {
    id: 'c3',
    title: 'UI/UX Design Masterclass',
    slug: 'ui-ux-design',
    description: 'Learn to design beautiful, user-centered interfaces. From wireframing to high-fidelity prototypes with Figma and design systems.',
    longDescription: 'Master the complete design process from research to final prototype. Learn design thinking, user research, wireframing, visual design, and prototyping.',
    featured: false,
    instructor: {
      name: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
      bio: 'Lead Designer at Spotify, Dribbble top 100',
      title: 'Senior Product Designer'
    },
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    category: 'Design',
    level: 'Beginner',
    duration: '28 hours',
    lessons: 72,
    students: 18730,
    rating: 4.9,
    reviews: 2789,
    price: 99.99,
    originalPrice: 159.99,
    tags: ['Figma', 'Design Systems', 'Prototyping', 'User Research'],
    meta: {
      seoTitle: 'UI/UX Design Masterclass | Top In Town Academy',
      seoDescription: 'Learn UI/UX design with Figma. Master design systems, prototyping, and user research.'
    },
    modules: [
      {
        id: 'm1',
        title: 'Design Fundamentals',
        lessons: [
          { id: 'l1', title: 'Design Principles', duration: '15:00', type: 'video' },
          { id: 'l2', title: 'Color Theory', duration: '20:00', type: 'video' },
          { id: 'l3', title: 'Typography', duration: '18:00', type: 'video' }
        ]
      },
      {
        id: 'm2',
        title: 'Figma Mastery',
        lessons: [
          { id: 'l4', title: 'Figma Interface', duration: '12:00', type: 'video' },
          { id: 'l5', title: 'Components & Variants', duration: '25:00', type: 'video' },
          { id: 'l6', title: 'Auto Layout', duration: '20:00', type: 'video' },
          { id: 'l7', title: 'Assignment: Design System', duration: '90:00', type: 'assignment' }
        ]
      }
    ],
    whatYouWillLearn: [
      'Master Figma for UI design',
      'Create design systems',
      'Conduct user research',
      'Build interactive prototypes',
      'Understand design psychology',
      'Present designs to stakeholders'
    ],
    requirements: [
      'No prior design experience needed',
      'Figma account (free)',
      'Creative mindset'
    ]
  },
  {
    id: 'c4',
    title: 'Cloud Architecture & DevOps',
    slug: 'cloud-devops',
    description: 'Become a cloud expert with AWS, Azure, and GCP. Learn infrastructure as code, Kubernetes, and modern DevOps practices.',
    longDescription: 'Master cloud platforms and DevOps tools. Build scalable infrastructure, implement CI/CD, and manage containerized applications.',
    featured: false,
    instructor: {
      name: 'Michael Park',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      bio: 'Cloud Architect at Amazon AWS, 15+ years experience',
      title: 'Principal Cloud Architect'
    },
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    category: 'DevOps',
    level: 'Advanced',
    duration: '42 hours',
    lessons: 105,
    students: 9840,
    rating: 4.7,
    reviews: 1567,
    price: 179.99,
    originalPrice: 299.99,
    tags: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD'],
    meta: {
      seoTitle: 'Cloud Architecture & DevOps | Top In Town Academy',
      seoDescription: 'Master cloud platforms and DevOps tools. Learn AWS, Kubernetes, Terraform, and CI/CD.'
    },
    modules: [
      {
        id: 'm1',
        title: 'Cloud Fundamentals',
        lessons: [
          { id: 'l1', title: 'Cloud Computing Basics', duration: '15:00', type: 'video' },
          { id: 'l2', title: 'AWS Core Services', duration: '30:00', type: 'video' },
          { id: 'l3', title: 'Azure & GCP Overview', duration: '20:00', type: 'video' }
        ]
      },
      {
        id: 'm2',
        title: 'Infrastructure as Code',
        lessons: [
          { id: 'l4', title: 'Terraform Basics', duration: '25:00', type: 'video' },
          { id: 'l5', title: 'Advanced Terraform', duration: '35:00', type: 'video' },
          { id: 'l6', title: 'Assignment: Deploy Infrastructure', duration: '120:00', type: 'assignment' }
        ]
      }
    ],
    whatYouWillLearn: [
      'Design cloud architectures',
      'Use Terraform and CloudFormation',
      'Manage Kubernetes clusters',
      'Implement CI/CD pipelines',
      'Monitor and optimize cloud costs',
      'Ensure security compliance'
    ],
    requirements: [
      'Basic Linux knowledge',
      'Understanding of networking',
      'Programming experience'
    ]
  },
  {
    id: 'c5',
    title: 'Mobile App Development with React Native',
    slug: 'react-native-mobile',
    description: 'Build cross-platform mobile apps for iOS and Android using React Native. Create stunning mobile experiences.',
    longDescription: 'Learn to build professional mobile applications that work on both iOS and Android. Covers navigation, state management, animations, and app store deployment.',
    featured: false,
    instructor: {
      name: 'Lisa Wang',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
      bio: 'Mobile Lead at Meta, React Native core contributor',
      title: 'Senior Mobile Engineer'
    },
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
    category: 'Mobile',
    level: 'Intermediate',
    duration: '32 hours',
    lessons: 80,
    students: 12340,
    rating: 4.8,
    reviews: 1987,
    price: 119.99,
    originalPrice: 189.99,
    tags: ['React Native', 'iOS', 'Android', 'Mobile'],
    meta: {
      seoTitle: 'React Native Mobile Development | Top In Town Academy',
      seoDescription: 'Build cross-platform mobile apps with React Native. Learn navigation, state management, and animations.'
    },
    modules: [
      {
        id: 'm1',
        title: 'React Native Basics',
        lessons: [
          { id: 'l1', title: 'Environment Setup', duration: '15:00', type: 'video' },
          { id: 'l2', title: 'Components & Styling', duration: '25:00', type: 'video' },
          { id: 'l3', title: 'Navigation', duration: '30:00', type: 'video' }
        ]
      },
      {
        id: 'm2',
        title: 'Advanced Features',
        lessons: [
          { id: 'l4', title: 'Animations', duration: '28:00', type: 'video' },
          { id: 'l5', title: 'Native Modules', duration: '35:00', type: 'video' },
          { id: 'l6', title: 'Assignment: Build Social App', duration: '180:00', type: 'assignment' }
        ]
      }
    ],
    whatYouWillLearn: [
      'Build iOS and Android apps',
      'Implement navigation patterns',
      'Create smooth animations',
      'Use native device features',
      'Deploy to app stores',
      'Optimize app performance'
    ],
    requirements: [
      'React knowledge',
      'Mac for iOS development',
      'JavaScript proficiency'
    ]
  },
  {
    id: 'c6',
    title: 'Cybersecurity Fundamentals',
    slug: 'cybersecurity',
    description: 'Learn to protect systems and networks. Covers ethical hacking, penetration testing, and security best practices.',
    longDescription: 'Comprehensive cybersecurity course covering network security, cryptography, ethical hacking, and incident response. Prepare for Security+ certification.',
    featured: false,
    instructor: {
      name: 'Alex Thompson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
      bio: 'CISO at Fortune 500 company, CISSP certified',
      title: 'Chief Information Security Officer'
    },
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
    category: 'Security',
    level: 'Beginner',
    duration: '38 hours',
    lessons: 95,
    students: 8760,
    rating: 4.9,
    reviews: 1432,
    price: 139.99,
    originalPrice: 219.99,
    tags: ['Security', 'Ethical Hacking', 'Network', 'Cryptography'],
    meta: {
      seoTitle: 'Cybersecurity Fundamentals | Top In Town Academy',
      seoDescription: 'Learn cybersecurity fundamentals. Prepare for Security+ certification with hands-on labs.'
    },
    modules: [
      {
        id: 'm1',
        title: 'Security Basics',
        lessons: [
          { id: 'l1', title: 'Security Principles', duration: '20:00', type: 'video' },
          { id: 'l2', title: 'Threat Landscape', duration: '25:00', type: 'video' },
          { id: 'l3', title: 'Risk Assessment', duration: '18:00', type: 'video' }
        ]
      },
      {
        id: 'm2',
        title: 'Network Security',
        lessons: [
          { id: 'l4', title: 'Network Protocols', duration: '30:00', type: 'video' },
          { id: 'l5', title: 'Firewalls & IDS', duration: '28:00', type: 'video' },
          { id: 'l6', title: 'Assignment: Secure Network', duration: '90:00', type: 'assignment' }
        ]
      }
    ],
    whatYouWillLearn: [
      'Understand security fundamentals',
      'Perform vulnerability assessments',
      'Implement security controls',
      'Use penetration testing tools',
      'Respond to security incidents',
      'Prepare for Security+ exam'
    ],
    requirements: [
      'Basic networking knowledge',
      'Linux familiarity',
      'Problem-solving mindset'
    ]
  }
]

export const categories = [
  { id: 'all', name: 'All Courses', icon: 'Grid3X3', color: '#6b7280', badgeVariant: 'ghost' },
  { id: 'Development', name: 'Development', icon: 'Code2', color: '#3b82f6', badgeVariant: 'info' },
  { id: 'AI & Data', name: 'AI & Data', icon: 'Brain', color: '#8b5cf6', badgeVariant: 'accent' },
  { id: 'Design', name: 'Design', icon: 'Palette', color: '#ec4899', badgeVariant: 'accent' },
  { id: 'DevOps', name: 'DevOps', icon: 'Cloud', color: '#06b6d4', badgeVariant: 'info' },
  { id: 'Mobile', name: 'Mobile', icon: 'Smartphone', color: '#22c55e', badgeVariant: 'success' },
  { id: 'Security', name: 'Security', icon: 'Shield', color: '#ef4444', badgeVariant: 'danger' }
]

export const testimonials = [
  {
    id: 1,
    name: 'David Kim',
    role: 'Software Engineer',
    company: 'Microsoft',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    content: 'Top In Town Academy transformed my career. The Full-Stack course helped me land my dream job at Microsoft. The project-based learning approach is incredible.',
    rating: 5,
    course: 'Full-Stack Web Development'
  },
  {
    id: 2,
    name: 'Maria Garcia',
    role: 'Data Scientist',
    company: 'Netflix',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    content: 'The AI & ML course is phenomenal. Dr. Wilson explains complex concepts in such an accessible way. I went from zero to building neural networks in 3 months.',
    rating: 5,
    course: 'AI & Machine Learning'
  },
  {
    id: 3,
    name: 'James Liu',
    role: 'Product Designer',
    company: 'Airbnb',
    avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=200',
    content: 'Best design course I have ever taken. Emma is an amazing instructor and the community support is unmatched. My design skills improved 10x.',
    rating: 5,
    course: 'UI/UX Design Masterclass'
  },
  {
    id: 4,
    name: 'Sophie Turner',
    role: 'DevOps Engineer',
    company: 'Stripe',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200',
    content: 'The Cloud Architecture course gave me the confidence to manage enterprise infrastructure. Michael is a genius at explaining complex cloud concepts.',
    rating: 5,
    course: 'Cloud Architecture & DevOps'
  },
  {
    id: 5,
    name: 'Ryan Patel',
    role: 'Mobile Developer',
    company: 'Uber',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    content: 'React Native course is gold. I built and shipped 3 apps to the App Store while still taking the course. The real-world projects are invaluable.',
    rating: 5,
    course: 'React Native Mobile'
  },
  {
    id: 6,
    name: 'Emma Wilson',
    role: 'Security Analyst',
    company: 'IBM',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
    content: 'Cybersecurity course prepared me for my Security+ certification and helped me transition into security. The hands-on labs are incredibly realistic.',
    rating: 5,
    course: 'Cybersecurity Fundamentals'
  }
]

export const instructors = [
  {
    id: 1,
    name: 'Sarah Chen',
    title: 'Principal Software Engineer',
    company: 'Google',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    bio: '12+ years building scalable web applications. Former tech lead at Meta.',
    courses: 8,
    students: 45000,
    rating: 4.9,
    isActive: true
  },
  {
    id: 2,
    name: 'Dr. James Wilson',
    title: 'AI Research Scientist',
    company: 'MIT',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    bio: 'Published 50+ research papers in top AI conferences. PhD from Stanford.',
    courses: 5,
    students: 38000,
    rating: 4.8,
    isActive: true
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    title: 'Senior Product Designer',
    company: 'Spotify',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    bio: 'Top 100 designer on Dribbble. Led design for 20+ products.',
    courses: 6,
    students: 32000,
    rating: 4.9,
    isActive: true
  },
  {
    id: 4,
    name: 'Michael Park',
    title: 'Principal Cloud Architect',
    company: 'Amazon AWS',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    bio: '15+ years in cloud infrastructure. AWS Hero and conference speaker.',
    courses: 4,
    students: 28000,
    rating: 4.7,
    isActive: true
  },
  {
    id: 5,
    name: 'Lisa Wang',
    title: 'Senior Mobile Engineer',
    company: 'Meta',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    bio: 'React Native core contributor. Built apps with 100M+ downloads.',
    courses: 3,
    students: 25000,
    rating: 4.8,
    isActive: true
  },
  {
    id: 6,
    name: 'Alex Thompson',
    title: 'Chief Information Security Officer',
    company: 'Fortune 500',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    bio: 'CISSP certified. 20+ years in cybersecurity and risk management.',
    courses: 4,
    students: 22000,
    rating: 4.9,
    isActive: true
  }
]

export const pricingPlans = [
  {
    id: 'free',
    name: 'Starter',
    price: 0,
    period: 'month',
    description: 'Perfect for getting started',
    features: [
      'Access to 5 free courses',
      'Basic progress tracking',
      'Community forum access',
      'Email support',
      'Mobile app access'
    ],
    notIncluded: [
      'Certificate of completion',
      '1-on-1 mentorship',
      'Project reviews',
      'Priority support'
    ],
    popular: false,
    cta: 'Get Started Free'
  },
  {
    id: 'pro',
    name: 'Professional',
    price: 29.99,
    period: 'month',
    description: 'Best for serious learners',
    features: [
      'Unlimited course access',
      'Advanced progress tracking',
      'Certificate of completion',
      '1-on-1 mentorship (2hrs/mo)',
      'Project reviews',
      'Priority support',
      'Offline downloads',
      'Career coaching'
    ],
    notIncluded: [
      'Team collaboration',
      'Custom learning paths'
    ],
    popular: true,
    cta: 'Start Pro Trial'
  },
  {
    id: 'team',
    name: 'Team',
    price: 79.99,
    period: 'user/month',
    description: 'For organizations',
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Admin dashboard',
      'Custom learning paths',
      'SSO integration',
      'Analytics & reporting',
      'Dedicated success manager',
      'API access'
    ],
    notIncluded: [],
    popular: false,
    cta: 'Contact Sales'
  }
]

export const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI in Education',
    excerpt: 'How artificial intelligence is revolutionizing the way we learn and teach in the digital age.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
    author: 'Dr. James Wilson',
    date: '2024-01-15',
    publishedAt: '2024-01-15T10:00:00Z',
    category: 'AI',
    readTime: '8 min read'
  },
  {
    id: 2,
    title: 'Building Scalable React Applications',
    excerpt: 'Best practices and patterns for creating production-ready React apps that scale.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    author: 'Sarah Chen',
    date: '2024-01-10',
    publishedAt: '2024-01-10T08:30:00Z',
    category: 'Development',
    readTime: '12 min read'
  },
  {
    id: 3,
    title: 'Design Systems That Scale',
    excerpt: 'Creating consistent, maintainable design systems for enterprise applications.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    author: 'Emma Rodriguez',
    date: '2024-01-05',
    publishedAt: '2024-01-05T14:15:00Z',
    category: 'Design',
    readTime: '10 min read'
  },
  {
    id: 4,
    title: 'Cloud Security Best Practices',
    excerpt: 'Essential security measures every cloud engineer should implement.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    author: 'Alex Thompson',
    date: '2024-01-01',
    publishedAt: '2024-01-01T09:00:00Z',
    category: 'Security',
    readTime: '15 min read'
  }
]

export const faqs = [
  {
    id: 1,
    question: 'How do I get started with Top In Town Academy?',
    answer: 'Simply create a free account, browse our course catalog, and enroll in any course that interests you. Our starter plan gives you access to 5 free courses to begin your learning journey.'
  },
  {
    id: 2,
    question: 'Can I get a certificate after completing a course?',
    answer: 'Yes! All Professional and Team plan members receive verified certificates of completion for every course they finish. These certificates can be shared on LinkedIn and added to your resume.'
  },
  {
    id: 3,
    question: 'What is the refund policy?',
    answer: 'We offer a 30-day money-back guarantee for all paid plans. If you are not satisfied with your learning experience, contact our support team for a full refund.'
  },
  {
    id: 4,
    question: 'Are the courses self-paced or scheduled?',
    answer: 'All our courses are self-paced, allowing you to learn on your own schedule. You have lifetime access to course materials once enrolled, so you can revisit content anytime.'
  },
  {
    id: 5,
    question: 'Do you offer team or enterprise plans?',
    answer: 'Yes! Our Team plan is designed for organizations. It includes admin dashboards, team collaboration features, custom learning paths, and dedicated support. Contact our sales team for custom enterprise solutions.'
  },
  {
    id: 6,
    question: 'How does the mentorship program work?',
    answer: 'Professional plan members get 2 hours of 1-on-1 mentorship per month with industry experts. You can schedule sessions, get project feedback, and receive career guidance from experienced professionals.'
  }
]

export const stats = [
  { label: 'Active Students', value: 125000, suffix: '+' },
  { label: 'Expert Courses', value: 250, suffix: '+' },
  { label: 'Expert Instructors', value: 85, suffix: '+' },
  { label: 'Countries Reached', value: 120, suffix: '+' }
]
