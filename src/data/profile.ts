export type Locale = 'vi' | 'en';

export interface LocalizedString {
  vi: string;
  en: string;
}

export interface NavItem {
  id: string;
  label: LocalizedString;
}

export interface ProjectItem {
  id: string;
  category: 'research' | 'project';
  title: LocalizedString;
  role: LocalizedString;
  period: LocalizedString;
  badge?: LocalizedString;
  highlights: LocalizedString[];
  tech: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedString;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface ActivityItem {
  title: LocalizedString;
  role: LocalizedString;
  year: string;
  description: LocalizedString;
}

export interface ProfileData {
  monogram: string;
  name: string;
  role: LocalizedString;
  tagline: LocalizedString;
  objective: LocalizedString;
  location: LocalizedString;
  availability: LocalizedString;
  contact: {
    email: string;
    githubUrl: string;
    githubLabel: string;
    facebookUrl: string;
    facebookLabel: string;
  };
  nav: NavItem[];
  research: ProjectItem[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
  education: {
    school: LocalizedString;
    period: string;
    major: LocalizedString;
    majorGpaLabel: LocalizedString;
    majorGpaValue: '3.1 / 4.0';
    courseworkLabel: LocalizedString;
    coursework: LocalizedString[];
  };
  certifications: CertificationItem[];
  activities: ActivityItem[];
  interests: LocalizedString[];
  ui: Record<string, LocalizedString>;
}

export const profileData: ProfileData = {
  monogram: 'VB',
  name: 'Võ Hoài Buýt',
  role: {
    vi: 'AI Engineer',
    en: 'AI Engineer',
  },
  tagline: {
    vi: 'Thiết kế hệ thống RAG, tối ưu Local LLM và triển khai giải pháp AI thực chiến cho doanh nghiệp.',
    en: 'Building production-minded RAG pipelines, local LLM systems, and applied machine learning solutions.',
  },
  objective: {
    vi: 'Kỹ sư AI (AI Engineer) triển vọng với nền tảng vững chắc về Lập trình Hệ thống, Phân tích Dữ liệu và Machine Learning. Nắm vững kiến trúc mô hình ngôn ngữ lớn (Llama, DeepSeek, Qwen), kỹ thuật xử lý Vector Embeddings, toán học khoảng cách và vận hành Vector Database (MongoDB Atlas, ChromaDB). Thành thạo thiết kế và triển khai các giải pháp RAG thực chiến, tối ưu hóa hệ thống AI Local/Self-hosted phục vụ bài toán Trợ lý Tri thức và hệ thống gợi ý cho doanh nghiệp.',
    en: 'Aspiring AI Engineer with a strong foundation in systems programming, data analytics, and machine learning. Experienced with large language model architectures (Llama, DeepSeek, Qwen), vector embeddings, distance metrics, and vector databases (MongoDB Atlas, ChromaDB). Focused on designing and deploying practical RAG pipelines and optimizing local/self-hosted AI systems for enterprise knowledge assistants and recommendation workflows.',
  },
  location: {
    vi: 'Nha Trang, Khánh Hòa',
    en: 'Nha Trang, Khanh Hoa, Vietnam',
  },
  availability: {
    vi: 'Sẵn sàng cho cơ hội thực tập & dự án AI',
    en: 'Open to AI internships & collaborations',
  },
  contact: {
    email: 'hoaibuyt05@gmail.com',
    githubUrl: 'https://github.com/hoaibuyt-ai',
    githubLabel: 'github.com/hoaibuyt-ai',
    facebookUrl: 'https://facebook.com/buyt.vo',
    facebookLabel: 'facebook.com/buyt.vo',
  },
  nav: [
    {
      id: 'about',
      label: { vi: 'Giới thiệu', en: 'About' },
    },
    {
      id: 'experience',
      label: { vi: 'Nghiên cứu', en: 'Research' },
    },
    {
      id: 'projects',
      label: { vi: 'Dự án', en: 'Projects' },
    },
    {
      id: 'skills',
      label: { vi: 'Kỹ năng', en: 'Skills' },
    },
    {
      id: 'education',
      label: { vi: 'Học vấn', en: 'Education' },
    },
    {
      id: 'activities',
      label: { vi: 'Hoạt động', en: 'Activities' },
    },
    {
      id: 'contact',
      label: { vi: 'Liên hệ', en: 'Contact' },
    },
  ],
  research: [
    {
      id: 'omnichannel-churn',
      category: 'research',
      title: {
        vi: 'Dự án NCKH: Dự đoán khả năng rời bỏ khách hàng đa kênh',
        en: 'Research Project: Omnichannel Customer Churn Prediction',
      },
      role: {
        vi: 'Trưởng nhóm dự án',
        en: 'Project Lead',
      },
      period: {
        vi: '05/2025 – Nay',
        en: '05/2025 – Present',
      },
      badge: {
        vi: 'F1-score 0.84',
        en: 'F1-score 0.84',
      },
      highlights: [
        {
          vi: 'Thu thập, làm sạch và trích xuất đặc trưng (Feature Engineering) trên tập dữ liệu giao dịch bán hàng đa kênh.',
          en: 'Collected, cleaned, and engineered predictive features across omnichannel retail transaction datasets.',
        },
        {
          vi: 'Xây dựng, huấn luyện và so sánh các mô hình Random Forest, XGBoost và Logistic Regression; đạt độ chính xác F1-score 0.84 trên tập kiểm thử.',
          en: 'Built, trained, and benchmarked Random Forest, XGBoost, and Logistic Regression models, achieving an F1-score of 0.84 on the test set.',
        },
        {
          vi: 'Phân tích các yếu tố ảnh hưởng bằng SHAP và đề xuất kịch bản giữ chân khách hàng thực tế cho doanh nghiệp.',
          en: 'Interpreted key churn drivers using SHAP values and formulated actionable customer retention strategies for business stakeholders.',
        },
      ],
      tech: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'SQL', 'Matplotlib'],
    },
  ],
  projects: [
    {
      id: 'rinrec',
      category: 'project',
      title: {
        vi: 'Dự án RinRec: Hệ thống Nhận diện & Gợi ý Dịch vụ',
        en: 'RinRec: Recognition & Service Recommendation System',
      },
      role: {
        vi: 'Lập trình viên AI',
        en: 'AI Developer',
      },
      period: {
        vi: '06/2026 – 09/2026',
        en: '06/2026 – 09/2026',
      },
      badge: {
        vi: 'CNN + Top-K',
        en: 'CNN + Top-K',
      },
      highlights: [
        {
          vi: 'Phát triển module xác thực khách hàng qua nhận diện khuôn mặt tại quầy giao dịch ngân hàng (tích hợp Deep Learning/CNN).',
          en: 'Developed a face-recognition customer verification module for bank counters powered by Deep Learning/CNN models.',
        },
        {
          vi: 'Phân tích lịch sử và xu hướng sử dụng dịch vụ bằng mô hình Machine Learning nhằm cá nhân hóa trải nghiệm.',
          en: 'Analyzed historical usage and behavioral trends with machine learning to personalize customer service experiences.',
        },
        {
          vi: 'Triển khai thuật toán gợi ý Top-K giúp đề xuất gói dịch vụ phù hợp, đóng gói dịch vụ qua FastAPI và Docker.',
          en: 'Implemented a Top-K recommendation engine for tailored service packages and containerized inference APIs with FastAPI and Docker.',
        },
      ],
      tech: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'Docker', 'SQL'],
    },
    {
      id: 'local-rag',
      category: 'project',
      title: {
        vi: 'Local Knowledge Assistant (RAG Chatbot)',
        en: 'Local Knowledge Assistant (RAG Chatbot)',
      },
      role: {
        vi: 'Dự án cá nhân',
        en: 'Personal Project',
      },
      period: {
        vi: '02/2026 – 05/2026',
        en: '02/2026 – 05/2026',
      },
      badge: {
        vi: 'Local LLM + RAG',
        en: 'Local LLM + RAG',
      },
      highlights: [
        {
          vi: 'Thiết kế pipeline RAG tự động đọc tài liệu nội bộ (PDF/Markdown), chia đoạn (chunking) và tạo Vector Embeddings.',
          en: 'Engineered an automated RAG pipeline to ingest internal documents (PDF/Markdown), perform document chunking, and generate vector embeddings.',
        },
        {
          vi: 'Lưu trữ và truy vấn ngữ nghĩa tốc độ cao bằng ChromaDB kết hợp chạy mô hình Qwen/Llama cục bộ qua Ollama.',
          en: 'Enabled low-latency semantic retrieval via ChromaDB paired with local Qwen/Llama inference orchestrated through Ollama.',
        },
        {
          vi: 'Tối ưu prompt và cơ chế trích dẫn nguồn giúp giảm thiểu ảo giác (hallucination) của mô hình ngôn ngữ lớn.',
          en: 'Refined prompt engineering and source-citation grounding to reduce LLM hallucinations and improve answer verifiability.',
        },
      ],
      tech: ['Python', 'LangChain', 'ChromaDB', 'Ollama (Qwen/Llama)', 'MongoDB Atlas'],
    },
  ],
  skillGroups: [
    {
      id: 'ai-ml',
      title: {
        vi: 'AI / Machine Learning',
        en: 'AI / Machine Learning',
      },
      items: [
        'LLMs (Llama, DeepSeek, Qwen)',
        'RAG, Vector Embeddings & AI Agents',
        'Deep Learning (CNN, RNN, Transformers)',
        'Scikit-learn, XGBoost, PyTorch',
      ],
    },
    {
      id: 'vector-data',
      title: {
        vi: 'Vector DB & Data',
        en: 'Vector DB & Data',
      },
      items: [
        'ChromaDB, MongoDB Atlas',
        'SQL, NumPy, Pandas, Matplotlib',
      ],
    },
    {
      id: 'backend-deploy',
      title: {
        vi: 'Backend & Triển khai',
        en: 'Backend & Deployment',
      },
      items: [
        'Python, FastAPI, REST API',
        'Docker, Git, Ollama / vLLM',
      ],
    },
  ],
  education: {
    school: {
      vi: 'Đại học Nha Trang',
      en: 'Nha Trang University',
    },
    period: '2023 – 2027',
    major: {
      vi: 'Hệ thống Thông tin Quản lý',
      en: 'Management Information Systems',
    },
    majorGpaLabel: {
      vi: 'GPA chuyên ngành CNTT & Dữ liệu',
      en: 'IT & Data Major GPA',
    },
    majorGpaValue: '3.1 / 4.0',
    courseworkLabel: {
      vi: 'Môn học tiêu biểu',
      en: 'Key Coursework',
    },
    coursework: [
      { vi: 'Trí tuệ nhân tạo', en: 'Artificial Intelligence' },
      { vi: 'Cơ sở dữ liệu', en: 'Database Systems' },
      { vi: 'Phân tích thiết kế hệ thống', en: 'Systems Analysis & Design' },
      { vi: 'Thống kê ứng dụng', en: 'Applied Statistics' },
    ],
  },
  certifications: [
    {
      title: 'Google Data Analytics Certificate',
      issuer: 'Coursera',
      year: '2025',
    },
    {
      title: 'Scientific Computing with Python',
      issuer: 'FreeCodeCamp',
      year: '2026',
    },
  ],
  activities: [
    {
      title: {
        vi: 'Chương trình hỗ trợ cập nhật thông tin đảng viên',
        en: 'Party Member Record Digitization Program',
      },
      role: {
        vi: 'Tình nguyện viên',
        en: 'Volunteer',
      },
      year: '2026',
      description: {
        vi: 'Hỗ trợ các đơn vị rà soát, chuẩn hóa và số hóa hồ sơ thông tin đảng viên chính xác, bảo mật.',
        en: 'Assisted local units in reviewing, standardizing, and digitizing member records accurately and securely.',
      },
    },
    {
      title: {
        vi: 'Giải Chạy Marathon Tiền Phong',
        en: 'Tien Phong Marathon',
      },
      role: {
        vi: 'Tình nguyện viên',
        en: 'Volunteer',
      },
      year: '2026',
      description: {
        vi: 'Tham gia điều phối giao thông và hỗ trợ vận động viên đảm bảo an toàn xuyên suốt giải chạy.',
        en: 'Coordinated route traffic flow and supported runners to help ensure a safe race experience.',
      },
    },
  ],
  interests: [
    {
      vi: 'Thể thao (Bóng chuyền, bóng rổ)',
      en: 'Sports (Volleyball, Basketball)',
    },
    {
      vi: 'Nghe nhạc & chơi game',
      en: 'Music & Gaming',
    },
    {
      vi: 'Tham gia hoạt động tập thể',
      en: 'Team & Group Activities',
    },
  ],
  ui: {
    researchEyebrow: {
      vi: 'Nghiên cứu khoa học',
      en: 'Research',
    },
    researchTitle: {
      vi: 'Kinh nghiệm Nghiên cứu',
      en: 'Research Experience',
    },
    researchSubtitle: {
      vi: 'Ứng dụng Machine Learning và Explainable AI để giải quyết bài toán dự đoán dữ liệu thực tế.',
      en: 'Applying machine learning and explainable AI to real-world predictive modeling problems.',
    },
    projectsEyebrow: {
      vi: 'Dự án tiêu biểu',
      en: 'Selected Work',
    },
    projectsTitle: {
      vi: 'Dự án AI & Hệ thống',
      en: 'Featured Projects',
    },
    projectsSubtitle: {
      vi: 'Các giải pháp kết hợp Computer Vision, Recommendation Systems và Local RAG.',
      en: 'Applied systems spanning computer vision, recommendation engines, and local RAG pipelines.',
    },
    skillsEyebrow: {
      vi: 'Năng lực kỹ thuật',
      en: 'Technical Stack',
    },
    skillsTitle: {
      vi: 'Kỹ năng chuyên môn',
      en: 'Skills & Tooling',
    },
    skillsSubtitle: {
      vi: 'Tập trung vào mô hình ngôn ngữ lớn, truy xuất ngữ nghĩa và triển khai dịch vụ AI ổn định.',
      en: 'Focused on large language models, semantic retrieval, and reliable AI service deployment.',
    },
    educationEyebrow: {
      vi: 'Học vấn & Chứng chỉ',
      en: 'Credentials',
    },
    educationTitle: {
      vi: 'Học vấn & Chứng chỉ',
      en: 'Education & Certifications',
    },
    certificationsTitle: {
      vi: 'Chứng chỉ chuyên môn',
      en: 'Certifications',
    },
    activitiesEyebrow: {
      vi: 'Cộng đồng & Cá nhân',
      en: 'Community',
    },
    activitiesTitle: {
      vi: 'Hoạt động & Sở thích',
      en: 'Activities & Interests',
    },
    interestsTitle: {
      vi: 'Sở thích cá nhân',
      en: 'Personal Interests',
    },
    contactEyebrow: {
      vi: 'Kết nối',
      en: 'Get in Touch',
    },
    contactTitle: {
      vi: 'Liên hệ & Hợp tác',
      en: 'Contact',
    },
    contactSubtitle: {
      vi: 'Sẵn sàng trao đổi về cơ hội thực tập, dự án AI ứng dụng, RAG hoặc hệ thống dữ liệu.',
      en: 'Happy to discuss AI engineering internships, applied RAG projects, or data collaborations.',
    },
    viewProjects: {
      vi: 'Xem 2 dự án AI',
      en: 'Inspect AI Projects',
    },
    contactMe: {
      vi: 'Gửi email trao đổi',
      en: 'Send an Email',
    },
    copyEmail: {
      vi: 'Sao chép email',
      en: 'Copy email',
    },
    emailCopied: {
      vi: 'Đã sao chép',
      en: 'Copied',
    },
    copyError: {
      vi: 'Không thể tự sao chép, vui lòng chọn trực tiếp địa chỉ email.',
      en: 'Could not copy automatically. Please select the email directly.',
    },
    metricLabel: {
      vi: 'Chỉ số chính',
      en: 'Key Metric',
    },
    metricExplain: {
      vi: 'Đạt trên tập kiểm thử; giải thích yếu tố ảnh hưởng bằng SHAP.',
      en: 'Achieved on test split; key churn drivers explained with SHAP.',
    },
    techStack: {
      vi: 'Công nghệ sử dụng',
      en: 'Tech Stack',
    },
    footerNote: {
      vi: 'Xây dựng bằng Next.js, TypeScript & Tailwind CSS.',
      en: 'Built with Next.js, TypeScript & Tailwind CSS.',
    },
    skipToContent: {
      vi: 'Chuyển tới nội dung chính',
      en: 'Skip to main content',
    },
    menuLabel: {
      vi: 'Menu',
      en: 'Menu',
    },
    closeLabel: {
      vi: 'Đóng',
      en: 'Close',
    },
    lightMode: {
      vi: 'Chuyển sang giao diện Sáng',
      en: 'Switch to light theme',
    },
    darkMode: {
      vi: 'Chuyển sang giao diện Tối',
      en: 'Switch to dark theme',
    },
    researchModelsLabel: {
      vi: 'Mô hình so sánh',
      en: 'Benchmarked Models',
    },
    researchMethodLabel: {
      vi: 'Giải thích mô hình',
      en: 'Explainability',
    },
    researchRoleLabel: {
      vi: 'Vai trò',
      en: 'Role',
    },
    researchPeriodLabel: {
      vi: 'Thời gian',
      en: 'Timeline',
    },
    focusLabel: {
      vi: 'Trọng tâm kỹ thuật',
      en: 'Technical Focus',
    },
    gpaShortLabel: {
      vi: 'GPA chuyên ngành CNTT & Dữ liệu',
      en: 'IT & Data Major GPA',
    },
    periodShortLabel: {
      vi: 'Niên khóa Đại học Nha Trang',
      en: 'Nha Trang University',
    },
    researchMetricShortLabel: {
      vi: 'Kết quả NCKH (tập kiểm thử)',
      en: 'Research Benchmark (test split)',
    },
    openMenu: {
      vi: 'Mở menu điều hướng',
      en: 'Open navigation menu',
    },
    closeMenu: {
      vi: 'Đóng menu điều hướng',
      en: 'Close navigation menu',
    },
    switchTheme: {
      vi: 'Chuyển đổi giao diện Sáng / Tối',
      en: 'Toggle light / dark theme',
    },
    switchLang: {
      vi: 'Chuyển đổi ngôn ngữ VI / EN',
      en: 'Switch language VI / EN',
    },
    pipelineLabel: {
      vi: 'Kiến trúc RAG cục bộ',
      en: 'Local RAG Architecture',
    },
    pipelineHint: {
      vi: 'Chọn từng bước để xem stack',
      en: 'Select a stage to inspect stack',
    },
    backToTop: {
      vi: 'Lên đầu trang',
      en: 'Back to top',
    },
    researchFocus: {
      vi: 'Phân tích mô hình',
      en: 'Model Benchmark',
    },
    courseworkCount: {
      vi: '4 môn trọng tâm',
      en: '4 core courses',
    },
    skillsCount: {
      vi: 'nhóm năng lực',
      en: 'core domains',
    },
  },
};
