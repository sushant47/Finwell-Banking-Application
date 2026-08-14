import { Account, BudgetLimit, Contact, Transaction, User } from './types';

export const INITIAL_USER: User = {
  name: 'Alex',
  email: 'alex@finwell.com',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIdioRSWMZz98Qb-E-3Om4ZY1P0hXeIZdFXWnFquq0NHatY0OwO1kPOPK4tbNhWLVxyVuX77Umyut6__w8TloW6mPIOyHggLaT4b6sD-TMH5gCmeGMaSfOHgugkt5REYGuqwlfJ2U4zoBlaSJIEzZY-VH02x8r95L_WrcCLn-g_bPnhGHbvdAMcrs58kD_xoG2SqZcSrFifRUnXa_XPxur5oa-jNaM1ic2szmMtsaIXvj7QLw0g6Q8'
};

export const INITIAL_ACCOUNTS: Account[] = [
  {
    id: 'checking',
    name: 'Checking Account',
    accountNumber: '•••• 8829',
    balance: 14240.50,
    type: 'checking',
    tag: 'Standard Checking'
  },
  {
    id: 'savings',
    name: 'High-Yield Savings',
    accountNumber: '•••• 4401',
    balance: 45920.88,
    type: 'savings',
    apy: '4.5% APY',
    tag: 'Growth Account'
  },
  {
    id: 'emergency',
    name: 'Emergency Fund',
    accountNumber: '•••• 4412',
    balance: 45000.00,
    type: 'emergency',
    tag: 'Reserve Savings'
  }
];

export const INITIAL_BUDGETS: BudgetLimit[] = [
  {
    id: 'groceries',
    category: 'Groceries',
    spent: 340,
    limit: 500,
    status: 'Good',
    icon: 'eco'
  },
  {
    id: 'entertainment',
    category: 'Entertainment',
    spent: 420,
    limit: 450,
    status: 'Warning',
    icon: 'movie'
  },
  {
    id: 'fuel',
    category: 'Fuel & Travel',
    spent: 150,
    limit: 300,
    status: 'On Track',
    icon: 'directions_car'
  },
  {
    id: 'medical',
    category: 'Medical',
    spent: 280,
    limit: 200,
    status: 'Over',
    icon: 'health_and_safety'
  }
];

export const INITIAL_CONTACTS: Contact[] = [
  {
    id: 'elena',
    name: 'Elena Rodriguez',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUwZ-nlrOYQH0yGD1flXf4kdG17333kc3xxu7y5kXRpBKZH_WjULJ4G-XUl3URSBpRyRTfUK3W05pXrWBnnOG5Ks8qI_ig2ZUV76y_mhfs3Se4QWfi-WRYKpijmjoUe97W8ssS_9sdi6TDx6yAvzu7Ob6s0gaqeaPPVy_8Or-HHNeR8w3rlGRXBIlkevgG6tdo21HX1ftoxwsuGLgWqzhducLV5MHf3b1KQBwgG4Cj_9V7yJOqgk6A',
    role: 'Product Designer'
  },
  {
    id: 'marcus',
    name: 'Marcus T.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4_FIuw9AU95YZIbBD8ZFzbSi3dr8Cdsp4bG5_XoM6Wutb444nJnaCSSKInfAqQTbXAoxD9obMZ9rmNgHh9Cd0os7dWZI9wQ5KE_eMyn5R5fYJEzmCGfuPE7y8CDggRmyRSCVbP3YfrFgqP1dc1UGm8tkdwFbMeTuxPdW7Skixiz20eLM3I8IPYIBvV65VXKyRDc6YAk4LTg5HcMQh3uWqsGuunoGCLkk837Q8iHq4ov9CWzslTVng',
    role: 'Developer'
  },
  {
    id: 'sophia',
    name: 'Sophia',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrZj3lfEJ4tk_edAMTvd-1z8kCtW1iGFhe52cTyPSv5sTnHYGzjEZmHARp4i8O9I-gnH9XztZ8v-uvlcAIJ13qItd-hGE8TB96V_xw_-e6u1MoVKOSSbSoy1yAH5cqY79ZeZlN2nW82ky9JfYzc4W3HXiZB1DKeT2wRyKKjjZLvCtKaHy59E9EW2_A60Rzz4LznnzeZW90-mbUoq4uWlTkKfGn25ZizjtlRykuDBfzKYWsapMT0egc',
    role: 'Art Director'
  },
  {
    id: 'jordan',
    name: 'Jordan',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAH6yYwxSfeJaXAhkm8QJbalLSVvxqVvgeWtAdcVEq0oTj1V6ekrN9xflTUB6TVmdycnZ7PDfD6BNL6fDQNEupTHI2ZsH-i0eYVtsUFysqE9qSMt7nFNcKPjkH2_9-aKulCQrujTi9phYSGwkuvxp7lQ2bEgPsTUjwspsu-rZxTvLdiQTJXrZDy1pQTpbS6guwDVJ7qDJdASKWLiS6sbxriBJjykqiUv-Sjrv2mwhombty7TvZtC84k',
    role: 'Financial Analyst'
  },
  {
    id: 'linda',
    name: 'Linda',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBITk5Ao1o7huwFwW9aw-gcVVROwp19wCqjjKqHlHI1ZpnEAIpd7Vug852SksCqK7w1mzA1N_P1RGdGyk-Y9lB6inbyx-lRwWgJ6ntDG3RJpyd7aAUKdNepGyb-H7cJeTENpkWIA8gCF-8xS_Xw8a5HwXJnIIMrgcxJ6y2-LzLvlGqyJCsVjWMw7xlVAYIjWOGccto3wTpavMGCWQVMhUpTcMZi-ZIp0iw8bC5IFkGHE75TX8TZmYTq',
    role: 'Wealth Advisor'
  },
  {
    id: 'sarah',
    name: 'Sarah K.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDybUo8RbAQPR-DBhZ2vyz5bMEwOerwmzeRGjRN3pEucbwinxo0nmXNwLOhb2ElFAcVIHjdNAZO8E-P0dbPBsvXs9XfyyR2F6GCrIm5zGnVGsiJwS5U4bs1DW_8D52QMOrq38hS-TVAvWqYm1MSzrnZE-e2SJCQ-jRsIlb05rgdBqtm0DirfMjQf5gL67Xf02LOrpOGFg4gBdZRurc_a4hlcGpKqbWkEGriHxVdD-Sh5CJD6LMJFyKQ',
    role: 'Project Manager'
  },
  {
    id: 'david',
    name: 'David R.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzg9kfI3I-z3gONkKx9yCfGKqsf9X4VZIlTF2PGEwBM9Ziq0WaEFRNYZjrfy8iCnavEUoo2d-VwJHig6srWoCGexaEzxUT1wgKh-5SiqX9_xfwZDdpw6RTMIhvDRtKNp1b_HM6FA4D54A6ga2WQr9xRilsAkAGPv_eOgQn6FU7CGhjThByZyEl2VXDK2o4e-W_hgLdJUeLhkF72FpomHToWQD9gc5xETqihmdpMZmnJhkbIgXlFAcs',
    role: 'Marketing Lead'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx1',
    merchant: 'Apple Store',
    category: 'Shopping',
    date: 'Oct 24, 2023',
    time: '10:45 AM',
    amount: -14.99,
    status: 'Completed'
  },
  {
    id: 'tx2',
    merchant: 'Tech Solutions Inc.',
    category: 'Income',
    date: 'Oct 23, 2023',
    time: '09:00 AM',
    amount: 6400.00,
    status: 'Completed'
  },
  {
    id: 'tx3',
    merchant: 'Savings Vault',
    category: 'Transfer',
    date: 'Oct 22, 2023',
    time: '02:30 PM',
    amount: -1000.00,
    status: 'Pending'
  },
  {
    id: 'tx4',
    merchant: 'Starbucks',
    category: 'Dining',
    date: 'Oct 22, 2023',
    time: '08:15 AM',
    amount: -6.50,
    status: 'Completed'
  },
  {
    id: 'tx5',
    merchant: 'Uber',
    category: 'Travel',
    date: 'Oct 21, 2023',
    time: '11:10 PM',
    amount: -32.40,
    status: 'Completed'
  },
  {
    id: 'tx6',
    merchant: 'Morning Brew Cafe',
    category: 'Dining',
    date: 'Oct 24, 2023',
    time: '08:12 AM',
    amount: -12.50,
    status: 'Completed'
  },
  {
    id: 'tx7',
    merchant: 'Cloud Services Ltd',
    category: 'Utilities',
    date: 'Oct 23, 2023',
    time: '03:15 PM',
    amount: -84.99,
    status: 'Completed'
  },
  {
    id: 'tx8',
    merchant: 'Global Tech Corp',
    category: 'Income',
    date: 'Oct 21, 2023',
    time: '11:00 AM',
    amount: 4250.00,
    status: 'Completed'
  },
  {
    id: 'tx9',
    merchant: 'Fresh Market',
    category: 'Shopping',
    date: 'Oct 20, 2023',
    time: '04:22 PM',
    amount: -156.40,
    status: 'Pending'
  },
  {
    id: 'tx10',
    merchant: 'Whole Foods Market',
    category: 'Food',
    date: 'Oct 28, 2023',
    time: '11:30 AM',
    amount: -142.30,
    status: 'Completed'
  },
  {
    id: 'tx11',
    merchant: 'NextEra Energy',
    category: 'Housing',
    date: 'Oct 27, 2023',
    time: '02:15 PM',
    amount: -85.00,
    status: 'Completed'
  },
  {
    id: 'tx12',
    merchant: 'Delta Airlines',
    category: 'Travel',
    date: 'Oct 25, 2023',
    time: '06:45 PM',
    amount: -430.22,
    status: 'Completed'
  }
];

export const loadState = <T>(key: string, defaultValue: T): T => {
  try {
    const value = localStorage.getItem(`finwell_${key}`);
    return value ? JSON.parse(value) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const saveState = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(`finwell_${key}`, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }
};
