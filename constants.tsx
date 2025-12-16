import React from 'react';
import { Course, DevelopmentProgram } from './types';

export const MONTHS = [
  '1月', '2月', '3月', '4月', '5月', '6月',
  '7月', '8月', '9月', '10月', '11月', '12月'
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    category: '协同合作与沟通影响',
    title: '沟通与人际影响',
    audience: '全员',
    audienceType: 'all',
    iconType: 'users',
    sessions: [
      { month: 3, duration: '2H', location: 'SH', type: 'offline', link: 'https://example.com/course/communication' }
    ]
  },
  {
    id: 'c2',
    category: '问题解决与高效执行',
    title: '系统化思维/数据分析工具',
    audience: '全员',
    audienceType: 'all',
    iconType: 'puzzle',
    sessions: [
      { month: 5, duration: '2.5H', location: 'SH', type: 'offline', link: 'https://example.com/course/logic' }
    ]
  },
  {
    id: 'c3',
    category: '职业发展与自我驱动',
    title: '打造心理韧性/复原力',
    audience: '全员',
    audienceType: 'all',
    iconType: 'zap',
    sessions: [
      { month: 11, duration: '3H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c4',
    category: '跨文化管理',
    title: '跨文化团队管理分享',
    audience: '资深管理者',
    audienceType: 'senior',
    iconType: 'globe',
    sessions: [
      { month: 1, duration: '2H', location: 'SH', type: 'offline' },
      { month: 4, duration: '2H', location: 'SH', type: 'offline', link: 'https://example.com/course/culture' }
    ]
  },
  {
    id: 'c5',
    category: '跨文化管理',
    title: '包容性领导力',
    audience: '初级管理者',
    audienceType: 'manager',
    iconType: 'globe',
    sessions: [
      { month: 8, duration: '2H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c6',
    category: '多样化激励',
    title: '团队激励',
    audience: '初级管理者',
    audienceType: 'manager',
    iconType: 'users',
    sessions: [
      { month: 1, duration: '2H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c7',
    category: '管理实战分享',
    title: '管理者赋能圆桌会',
    audience: '全部管理者',
    audienceType: 'manager',
    iconType: 'briefcase',
    sessions: [
      { month: 2, duration: '2H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c8',
    category: '管理实战分享',
    title: "Leader's Talk",
    audience: '全部管理者',
    audienceType: 'manager',
    iconType: 'briefcase',
    sessions: [
      { month: 6, duration: '2H', location: 'SH', type: 'offline' },
      { month: 7, duration: '2H', location: 'SH', type: 'offline' },
      { month: 11, duration: '2H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c9',
    category: '协同合作与沟通影响',
    title: '绩效面谈',
    audience: '全部管理者',
    audienceType: 'manager',
    iconType: 'message',
    sessions: [
      { month: 5, duration: '2H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c10',
    category: '协同合作与沟通影响',
    title: '关键对话',
    audience: '初级管理者',
    audienceType: 'manager',
    iconType: 'message',
    sessions: [
      { month: 4, duration: '3H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c11',
    category: '协同合作与沟通影响',
    title: '跨部门沟通',
    audience: '初级管理者',
    audienceType: 'manager',
    iconType: 'message',
    sessions: [
      { month: 9, duration: '2H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c12',
    category: '协同合作与沟通影响',
    title: '提案汇报',
    audience: '初级管理者',
    audienceType: 'manager',
    iconType: 'message',
    sessions: [
      { month: 10, duration: '2H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c13',
    category: '协同合作与沟通影响',
    title: '影响力',
    audience: '资深管理者',
    audienceType: 'senior',
    iconType: 'message',
    sessions: [
      { month: 5, duration: '3H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c14',
    category: '项目管理',
    title: '项目管理系列课',
    audience: '全员',
    audienceType: 'all',
    iconType: 'chart',
    sessions: [
      { month: 3, duration: '2H', location: 'SH', type: 'offline' },
      { month: 5, duration: '2H', location: 'SH', type: 'offline' },
      { month: 7, duration: '2H', location: 'SH', type: 'offline' },
      { month: 9, duration: '2H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c15',
    category: '技术专题',
    title: 'AI应用分享',
    audience: '全员',
    audienceType: 'all',
    iconType: 'puzzle',
    sessions: [
      { month: 1, duration: '1H', location: '', type: 'online', link: 'https://meet.google.com/abc-defg-hij' },
      { month: 5, duration: '2H', location: '', type: 'online' },
      { month: 9, duration: '2H', location: '', type: 'online' }
    ]
  },
  {
    id: 'c16',
    category: '产品专题',
    title: '优秀产品项目分享',
    audience: '全员',
    audienceType: 'all',
    iconType: 'puzzle',
    sessions: [
      { month: 4, duration: '1H', location: 'SH', type: 'offline' },
      { month: 9, duration: '1H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c17',
    category: '业务专题',
    title: '业务分享',
    audience: '全员',
    audienceType: 'all',
    iconType: 'puzzle',
    sessions: [
      { month: 3, duration: '1H', location: 'SH', type: 'offline' },
      { month: 7, duration: '1H', location: 'SH', type: 'offline' },
      { month: 8, duration: '1H', location: 'SH', type: 'offline' },
      { month: 10, duration: '1H', location: 'SH', type: 'offline' },
      { month: 11, duration: '1H', location: 'SH', type: 'offline' }
    ]
  },
  {
    id: 'c18',
    category: '语言能力提升',
    title: '英语沙龙',
    audience: '全员',
    audienceType: 'all',
    iconType: 'puzzle',
    sessions: [
      { month: 3, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true },
      { month: 4, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true },
      { month: 5, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true },
      { month: 6, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true },
      { month: 7, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true },
      { month: 8, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true },
      { month: 9, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true },
      { month: 10, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true },
      { month: 11, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true },
      { month: 12, duration: '1H EN', location: 'SH', type: 'offline', isEnglish: true }
    ]
  },
];

export const PROGRAMS: DevelopmentProgram[] = [
  {
    id: 'p1',
    badge: 'TMBA',
    badgeColor: 'bg-slate-900',
    title: 'TMBA',
    description: '项目面向资深管理者，旨在培养全球化高管，提升高阶管理者全球化视野、经营思维，升级系统性的商业知识结构！',
    linkText: '查看详情'
  },
  {
    id: 'p2',
    badge: 'TLDP',
    badgeColor: 'bg-blue-500',
    title: 'TLDP',
    description: '项目面向初级管理者特定群体，旨在通过多元化的复合式发展手段培养优秀中坚力量的综合能力，为未来蓄能！',
    linkText: '查看详情'
  },
  {
    id: 'p3',
    badge: 'TSAP',
    badgeColor: 'bg-green-500',
    title: 'TSAP',
    description: '项目面向个人贡献者特定群体，旨在锤炼学员领导力，强化思考力与执行力的同时，掌握团队带领知识，从而为成长为未来的管理者夯实基础！',
    linkText: '查看详情'
  },
  {
    id: 'p4',
    badge: 'T-Service Pro',
    badgeColor: 'bg-cyan-500',
    title: 'T-Service Pro',
    description: '本项目面向特定服务管理群体，通过拓展服务团队视野，提升专业与协作能力，驱动内部融合与持续成长！',
    linkText: '查看详情'
  }
];