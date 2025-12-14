
import { Project, Category } from './types';

export const projects: Project[] = [
  {
    id: 'inner-echo',
    title: '掌阅IP升级',
    category: 'IP+AIGC',
    group: 'AIGC',
    client: '掌阅®',
    year: '2025',
    location: '',
    services: [],
    description: '"小阅"作为掌阅集团的官方IP形象,是一只腹藏诗书、温温暖治愈的袋鼠。它不仅形象可爱,更是快乐与惊喜的传递者。本次形象焕新,我们在保留其核心特征的基础上进行了深度的打磨与升级;通过优化细节与简化元素,赋予品牌更具年轻化的活力,从而塑造独一无二的品牌记忆点,提升品牌认知度;同时,我们制定了系统化的通用视觉规范,确立统一标准,以大幅提升跨部门协作的效率。',
    thumbnail: 'https://github.com/bianj6-cpu/-1/blob/main/%E5%B0%8F%E9%98%85.jpg?raw=true',
    images: [
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/ip-02.jpg?raw=true', aspect: 'landscape' },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/ip-01.jpg?raw=true', aspect: 'landscape' },
      { 
        urls: [
          'https://github.com/bianj6-cpu/-1/blob/main/%E5%9C%A8%E5%90%97.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E5%BF%99.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%83%8A.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%8B%9C%E6%89%98.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%94%B6%E5%88%B0.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%AF%94%E5%BF%83.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%B3%AA%E6%B4%92%E8%81%8C%E5%9C%BA.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E7%82%B9%E8%B5%9E.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E8%80%B6.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E8%B0%A2%E8%B0%A2.gif?raw=true'
        ], 
        aspect: 'landscape' 
      },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/ip-04.jpg?raw=true', aspect: 'landscape' },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/ip-05.jpg?raw=true', aspect: 'landscape' },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/ip-06.jpg?raw=true', aspect: 'landscape' },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/ip-07.jpg?raw=true', aspect: 'landscape' },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/ip-08.jpg?raw=true', aspect: 'landscape' },
      { 
        url: 'https://github.com/bianj6-cpu/-1/blob/main/ip-09.jpg?raw=true', 
        urls: [
          'https://github.com/bianj6-cpu/-1/blob/main/51%20(1).gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E7%AB%AF%E5%8D%88_compressed.gif?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E5%9B%BD%E5%BA%86%20%E4%B8%AD%E7%A7%8B.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%98%A5%E8%8A%82.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%B8%85%E6%98%8E_compressed.gif?raw=true'
        ],
        aspect: 'landscape' 
      },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/ip-11.jpg?raw=true', aspect: 'landscape' }
    ]
  },
  {
    id: 'counter-print',
    title: '日常运营活动',
    category: '合集',
    group: '互联网',
    client: 'Oxford Pennant',
    year: '2023',
    location: 'London, UK',
    services: ['Web Design', 'E-commerce', 'Art Direction'],
    description: 'A digital storefront designed to showcase the tactile beauty of print media. The interface steps back, allowing the books and magazines to take center stage. Strict grids meet fluid typography.',
    thumbnail: 'https://github.com/bianj6-cpu/-1/blob/main/%E6%97%A5%E5%B8%B8%E8%BF%90%E8%90%A5.jpg?raw=true',
    images: [
      { 
        urls: [
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%97%A5%E5%B8%B8%E8%BF%90%E8%90%A5.png?raw=true'
        ],
        aspect: 'landscape',
        layout: 'col' 
      }
    ]
  },
  {
    id: 'neon-genesis',
    title: '掌阅校招',
    category: '春招+秋招',
    group: '互联网',
    client: '掌阅',
    year: '2025',
    location: 'Beijing, CN',
    services: [],
    description: '这个项目最大的价值在于品牌形象的成功转型与精准传达。掌阅以往给人的印象多停留在“传统阅读”，而通过这套视觉，我们结合公司“数字阅读+内容科技（AI/短剧）”的最新战略，成功打造了“年轻化+科技感+多元业务”的新雇主形象。这不仅是一次招聘宣传，更是一次面向年轻群体的品牌刷新，能够有效吸引对多元业务感兴趣的潜力人才。',
    thumbnail: 'https://github.com/bianj6-cpu/-1/blob/main/%E6%A0%A1%E6%8B%9B.jpg?raw=true',
    images: [
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/%E6%A0%A1%E6%8B%9B-.jpg?raw=true', aspect: 'landscape' },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/AIGC%E6%A8%A1%E6%9D%BF.jpg?raw=true', aspect: 'portrait', align: 'right' },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/%E5%BB%B6%E5%B1%95.jpg?raw=true', aspect: 'landscape' }
    ]
  },
  {
    id: 'synthetic-dreams',
    title: '棋魂',
    category: '单人海报',
    group: '影视',
    client: '小糖人',
    year: '2020',
    location: 'San Francisco, USA',
    services: ['Generative Imagery', 'Model Training', 'Curation'],
    description: '海报将棋盘作为元素并以人物一大一小与棋手和现实生活中的形象作为相呼应,展现人物状态及人物在剧中的妆发。此单人海报9张为一组。',
    thumbnail: 'https://github.com/bianj6-cpu/-1/blob/main/%E6%B5%B7%E6%8A%A5.jpg?raw=true',
    images: [
      { 
        urls: [
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%97%B6%E5%85%89%E7%BB%BF%E6%A0%87.jpg?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E5%B0%8F%E4%BA%AE%E7%BB%BF%E6%A0%87.jpg?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%96%B9%E7%BB%AA%E7%BB%BF%E6%A0%87.jpg?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%B2%88%E4%B8%80%E6%9C%97%E7%BB%BF%E6%A0%87.jpg?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E6%B4%AA%E6%B2%B3%E7%BB%BF%E6%A0%87.jpg?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E7%99%BD%E5%B7%9D%E7%BB%BF%E6%A0%87.jpg?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E7%99%BD%E6%BD%87%E6%BD%87%E7%BB%BF%E6%A0%87.jpg?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E8%A4%9A%E8%B5%A2%E7%BB%BF%E6%A0%87.jpg?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/%E8%B0%B7%E9%9B%A8%E7%BB%BF%E6%A0%87.jpg?raw=true'
        ],
        aspect: 'landscape',
        layout: 'horizontal-strip'
      }
    ]
  },
  {
    id: 'mono-form',
    title: 'app升级',
    category: '端外宣传',
    group: '互联网',
    client: '掌阅',
    year: '2025',
    location: 'Berlin, Germany',
    services: ['UI/UX', 'Digital Archive'],
    description: '借着周年庆的契机，我们配合业务侧的“纯净体验+AI赋能”的战略，将APP从过去偏重运营、广告位繁杂的状态，转变为一个“轻量化、更智能、沉浸式”的阅读工具。这直接解决了用户长期诟病的“界面臃肿”痛点，有效提升了老用户的满意度和产品的口碑。\n视觉上的核心亮点是打造了“通透呼吸感”的全新视觉语言。\n区别于传统阅读APP的厚重感，我采用了3D磨砂玻璃材质作为主视觉基调。\n- 色彩上：摒弃了沉重的深色块，启用了大量品牌色科技蓝和清爽的绿色作为点缀。\n- 质感上：通过玻璃拟态来表现轻量化，既保留了科技感，又让宣传图界面看起来非常轻盈、给用户一种“耳目一新”的升级感。',
    thumbnail: 'https://github.com/bianj6-cpu/-1/blob/main/%E5%93%81%E7%89%8C%E5%8D%87%E7%BA%A7.jpg?raw=true',
    images: [
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/app-01.jpg?raw=true', aspect: 'landscape' },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/app-02.jpg?raw=true', aspect: 'landscape' },
      { url: 'https://github.com/bianj6-cpu/-1/blob/main/app-03.jpg?raw=true', aspect: 'landscape' },
    ]
  },
  {
    id: 'void-walker',
    title: '日历卡片',
    category: 'AIGC',
    group: 'AIGC',
    client: '个人',
    year: '2024',
    location: 'Los Angeles, USA',
    services: ['VFX', 'Color Grading'],
    description: '项目的亮点在于将AI的生成能力与中国传统文化进行了一次结合。我通过设定统一的肌理材质Prompt,并从《中国传统色》和二十四节气有关的诗句中汲取灵感,为每个节气都生成了独特的画面。最终呈现出一套既有统一视觉风格、又各自蕴含独特意境的系列作品。',
    thumbnail: 'https://github.com/bianj6-cpu/-1/blob/main/AIGC.jpg?raw=true',
    images: [
      { 
        urls: [
          'https://github.com/bianj6-cpu/-1/blob/main/1-%E7%AB%8B%E5%A4%8F.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/2%E5%B0%8F%E6%BB%A1.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/3%E8%8A%92%E7%A7%8D.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/4-%E7%AB%8B%E6%98%A5.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/5-%E9%9B%A8%E6%B0%B4.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/6%E6%83%8A%E8%9B%B0.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/7%E5%A4%8F%E8%87%B3.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/8%E5%B0%8F%E6%9A%91.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/9%E5%A4%A7%E6%9A%91.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/10-%E6%98%A5%E5%88%86.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/11%E6%B8%85%E6%98%8E.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/12%E8%B0%B7%E9%9B%A8.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/13%E7%AB%8B%E7%A7%8B.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/14%E5%A4%84%E6%9A%91.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/15-%E7%99%BD%E9%9C%B2.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/16%E7%AB%8B%E5%86%AC.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/17-%E5%B0%8F%E9%9B%AA.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/18%E5%A4%A7%E9%9B%AA.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/19%E7%A7%8B%E5%88%86.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/20%E5%AF%92%E9%9C%B2.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/21-%E9%9C%9C%E9%99%8D.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/22-%E5%86%AC%E8%87%B3.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/23%E5%B0%8F%E5%AF%92.GIF?raw=true',
          'https://github.com/bianj6-cpu/-1/blob/main/24-%E5%A4%A7%E5%AF%92.GIF?raw=true'
        ], 
        aspect: 'portrait',
        align: 'center',
        layout: 'grid'
      }
    ]
  },
  // New Internet Projects to reach 10 total (3 existing + 7 new)
  {
    id: 'int-004',
    title: 'AIGC探索',
    category: 'IP+画风',
    group: '互联网',
    client: 'SmartLife',
    year: '2023',
    location: 'Shenzhen, CN',
    services: ['个人'],
    description: 'A unified control interface for smart home ecosystems.',
    thumbnail: 'https://github.com/bianj6-cpu/-1/blob/main/%E6%9C%80%E7%BB%88%E7%89%88-AIGC.jpg?raw=true',
    images: [{ url: 'https://github.com/bianj6-cpu/-1/blob/main/%E6%9C%80%E7%BB%88%E7%89%88-AIGC.jpg?raw=true', aspect: 'landscape' }]
  },
  {
    id: 'int-005',
    title: '掌阅16周年庆',
    category: '年会+线下物料',
    group: '互联网',
    client: 'FinTech Corp',
    year: '2023',
    location: 'Shanghai, CN',
    services: ['Data Visualization', 'Dashboard'],
    description: 'Complex financial data visualization dashboard for enterprise users.',
    thumbnail: 'https://github.com/bianj6-cpu/-1/blob/main/%E5%B9%B4%E4%BC%9AKV.jpg?raw=true',
    images: [{ url: 'https://github.com/bianj6-cpu/-1/blob/main/%E5%B9%B4%E4%BC%9AKV.jpg?raw=true', aspect: 'landscape' }]
  },
  {
    id: 'int-006',
    title: '火山引擎活动视觉',
    category: '运营+周边',
    group: '互联网',
    client: 'EduPlus',
    year: '2022',
    location: 'Beijing, CN',
    services: ['Web Design', 'System'],
    description: '',
    thumbnail: 'https://github.com/bianj6-cpu/-1/blob/main/%E5%AD%97%E8%8A%82-21.png?raw=true',
    images: [
      {
        layout: 'neural-helix',
        aspect: 'landscape',
        urls: [
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-09.png',
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-15.png',
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-16.png',
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-17.png',
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-19.png',
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-08.png',
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-10.png',
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-11.png',
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-12.png',
          'https://raw.githubusercontent.com/bianj6-cpu/-1/main/%E5%AD%97%E8%8A%82-13.png'
        ]
      }
    ]
  }
];

export const archiveCategories: { title: string; count: string }[] = [
  { title: '互联网', count: '06' },
  { title: '影视', count: '01' },
  { title: 'AIGC', count: '02' },
];
