import { useState, useRef } from 'react'
import './App.css'

const GURUS = [
  { name: 'Terra Coya', return: '+99926.73%', period: '5.8Y', winRate: '100.00%', maxDD: '+99.99%', ddPositive: true, avatar: '/assets/avatar1.png' },
  { name: 'Flying Kitten', return: '+224.09%', period: '3Y', winRate: '86.20%', maxDD: '-21.27%', ddPositive: false, avatar: '/assets/avatar2.png' },
  { name: 'Koolgal', return: '+180.09%', period: '3Y', winRate: '186.20%', maxDD: '+15.27%', ddPositive: true, avatar: '/assets/avatar3.png' },
]

const STYLES = [
  'All Style',
  'Steady Gains',
  'Steady & Sharp',
  'Options Play',
  'US Focused',
  'HK Focused',
  'Bold Mover',
]

const RANKINGS_BY_PERIOD = {
  Yearly: [
    { rank: 1, name: 'Terrancognita', badges: [{ type: 'super-discloser' }], assets: 'Assets 999W+', return: '+45263.74%', positive: true, winRate: '100.00%', maxDD: '+99.99%', ddPositive: true, tags: [['Premium Winning Rate', 'High-Frequency Trading'], ['Premium RoR', 'Options Trader']], avatar: '/assets/rank-avatar1.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #fff3e0 0%, rgba(255,253,249,0) 30%)' },
    { rank: 2, name: 'Bonediso', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }, { type: 'icon', src: '/assets/rank-icon2b.png' }], assets: 'Assets 500W+', return: '+21263.74%', positive: true, winRate: '95.94%', maxDD: '+90.27%', ddPositive: true, tags: [['Premium Winning Rate', 'Premium RoR']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #ebf0fa 0%, rgba(251,252,255,0) 30%)' },
    { rank: 3, name: 'Careolin', badges: [{ type: 'lv', text: 'LV8' }], assets: 'Assets 109W+', return: '+263.74%', positive: true, winRate: '56.72%', maxDD: '+15.27%', ddPositive: true, tags: [['High-Frequency Trading', 'Options Trader']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #faede6 0%, rgba(255,252,251,0) 30%)' },
    { rank: 4, name: 'TradeKing', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }], assets: 'Assets 300W+', return: '+198.52%', positive: true, winRate: '72.35%', maxDD: '+22.18%', ddPositive: true, tags: [['Steady Gains', 'US Focused']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: null },
    { rank: 5, name: 'SilverFox', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }], assets: 'Assets 200W+', return: '+156.88%', positive: true, winRate: '65.41%', maxDD: '-9.73%', ddPositive: false, tags: [['Options Play', 'Bold Mover']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: null },
    { rank: 50, name: 'Boney', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }, { type: 'icon', src: '/assets/badge-16.png' }], assets: 'Assets 500W+', return: '+187.74%', positive: true, winRate: '28.94%', maxDD: '-15.27%', ddPositive: false, tags: [['Premium RoR', 'Options Trader']], avatar: '/assets/rank-avatar4.png', chartColor: '#F04E35', gradientBg: null },
  ],
  Monthly: [
    { rank: 1, name: 'Bonediso', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }, { type: 'icon', src: '/assets/rank-icon2b.png' }], assets: 'Assets 500W+', return: '+3842.17%', positive: true, winRate: '91.20%', maxDD: '+45.33%', ddPositive: true, tags: [['Premium Winning Rate', 'Steady Gains']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #fff3e0 0%, rgba(255,253,249,0) 30%)' },
    { rank: 2, name: 'Terrancognita', badges: [{ type: 'super-discloser' }], assets: 'Assets 999W+', return: '+2156.88%', positive: true, winRate: '88.50%', maxDD: '+38.72%', ddPositive: true, tags: [['High-Frequency Trading', 'Premium RoR']], avatar: '/assets/rank-avatar1.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #ebf0fa 0%, rgba(251,252,255,0) 30%)' },
    { rank: 3, name: 'SilverFox', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }], assets: 'Assets 200W+', return: '+876.41%', positive: true, winRate: '78.33%', maxDD: '-5.12%', ddPositive: false, tags: [['Options Play', 'US Focused']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #faede6 0%, rgba(255,252,251,0) 30%)' },
    { rank: 4, name: 'Careolin', badges: [{ type: 'lv', text: 'LV8' }], assets: 'Assets 109W+', return: '+534.29%', positive: true, winRate: '71.05%', maxDD: '+18.44%', ddPositive: true, tags: [['High-Frequency Trading', 'Bold Mover']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: null },
    { rank: 5, name: 'Boney', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }, { type: 'icon', src: '/assets/badge-16.png' }], assets: 'Assets 500W+', return: '+312.56%', positive: true, winRate: '62.18%', maxDD: '-12.88%', ddPositive: false, tags: [['Premium RoR', 'Options Trader']], avatar: '/assets/rank-avatar4.png', chartColor: '#08A866', gradientBg: null },
    { rank: 6, name: 'TradeKing', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }], assets: 'Assets 300W+', return: '+245.73%', positive: true, winRate: '58.92%', maxDD: '-18.55%', ddPositive: false, tags: [['Steady Gains', 'HK Focused']], avatar: '/assets/rank-avatar2.png', chartColor: '#F04E35', gradientBg: null },
  ],
  Weekly: [
    { rank: 1, name: 'SilverFox', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }], assets: 'Assets 200W+', return: '+128.93%', positive: true, winRate: '85.71%', maxDD: '+12.44%', ddPositive: true, tags: [['Options Play', 'Bold Mover']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #fff3e0 0%, rgba(255,253,249,0) 30%)' },
    { rank: 2, name: 'TradeKing', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }], assets: 'Assets 300W+', return: '+97.62%', positive: true, winRate: '80.00%', maxDD: '+8.15%', ddPositive: true, tags: [['Steady Gains', 'US Focused']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #ebf0fa 0%, rgba(251,252,255,0) 30%)' },
    { rank: 3, name: 'Terrancognita', badges: [{ type: 'super-discloser' }], assets: 'Assets 999W+', return: '+85.44%', positive: true, winRate: '76.92%', maxDD: '-3.21%', ddPositive: false, tags: [['Premium Winning Rate', 'High-Frequency Trading']], avatar: '/assets/rank-avatar1.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #faede6 0%, rgba(255,252,251,0) 30%)' },
    { rank: 4, name: 'Bonediso', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }, { type: 'icon', src: '/assets/rank-icon2b.png' }], assets: 'Assets 500W+', return: '+63.17%', positive: true, winRate: '69.23%', maxDD: '-7.89%', ddPositive: false, tags: [['Premium RoR', 'HK Focused']], avatar: '/assets/rank-avatar2.png', chartColor: '#F04E35', gradientBg: null },
    { rank: 5, name: 'Careolin', badges: [{ type: 'lv', text: 'LV8' }], assets: 'Assets 109W+', return: '+42.58%', positive: true, winRate: '60.00%', maxDD: '+5.33%', ddPositive: true, tags: [['High-Frequency Trading', 'Options Trader']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: null },
    { rank: 6, name: 'Boney', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }, { type: 'icon', src: '/assets/badge-16.png' }], assets: 'Assets 500W+', return: '-8.32%', positive: false, winRate: '35.71%', maxDD: '-22.45%', ddPositive: false, tags: [['Premium RoR', 'Options Trader']], avatar: '/assets/rank-avatar4.png', chartColor: '#F04E35', gradientBg: null },
  ],
}

const STYLE_RANKINGS = {
  'Steady Gains': [
    { rank: 1, name: 'Bonediso', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }, { type: 'icon', src: '/assets/rank-icon2b.png' }], assets: 'Assets 500W+', return: '+8921.35%', positive: true, winRate: '97.12%', maxDD: '+45.88%', ddPositive: true, tags: [['Steady Gains', 'Premium Winning Rate']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #fff3e0 0%, rgba(255,253,249,0) 30%)' },
    { rank: 2, name: 'Terrancognita', badges: [{ type: 'super-discloser' }], assets: 'Assets 999W+', return: '+5432.18%', positive: true, winRate: '93.55%', maxDD: '+32.41%', ddPositive: true, tags: [['Steady Gains', 'Premium RoR']], avatar: '/assets/rank-avatar1.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #ebf0fa 0%, rgba(251,252,255,0) 30%)' },
    { rank: 3, name: 'TradeKing', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }], assets: 'Assets 300W+', return: '+1876.44%', positive: true, winRate: '85.29%', maxDD: '+18.63%', ddPositive: true, tags: [['Steady Gains', 'US Focused']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #faede6 0%, rgba(255,252,251,0) 30%)' },
    { rank: 4, name: 'SilverFox', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }], assets: 'Assets 200W+', return: '+743.92%', positive: true, winRate: '78.46%', maxDD: '-4.21%', ddPositive: false, tags: [['Steady Gains', 'HK Focused']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: null },
    { rank: 5, name: 'Careolin', badges: [{ type: 'lv', text: 'LV8' }], assets: 'Assets 109W+', return: '+521.37%', positive: true, winRate: '72.13%', maxDD: '+9.88%', ddPositive: true, tags: [['Steady Gains', 'Options Trader']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: null },
    { rank: 6, name: 'Boney', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }, { type: 'icon', src: '/assets/badge-16.png' }], assets: 'Assets 500W+', return: '+318.45%', positive: true, winRate: '64.29%', maxDD: '-12.56%', ddPositive: false, tags: [['Steady Gains', 'Premium RoR']], avatar: '/assets/rank-avatar4.png', chartColor: '#F04E35', gradientBg: null },
    { rank: 7, name: 'LuckyDragon', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }], assets: 'Assets 80W+', return: '+215.62%', positive: true, winRate: '58.33%', maxDD: '-17.44%', ddPositive: false, tags: [['Steady Gains', 'US Focused']], avatar: '/assets/rank-avatar1.png', chartColor: '#F04E35', gradientBg: null },
  ],
  'Steady & Sharp': [
    { rank: 1, name: 'Careolin', badges: [{ type: 'lv', text: 'LV8' }], assets: 'Assets 109W+', return: '+12450.67%', positive: true, winRate: '89.74%', maxDD: '+55.12%', ddPositive: true, tags: [['Steady & Sharp', 'High-Frequency Trading']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #fff3e0 0%, rgba(255,253,249,0) 30%)' },
    { rank: 2, name: 'Terrancognita', badges: [{ type: 'super-discloser' }], assets: 'Assets 999W+', return: '+7823.41%', positive: true, winRate: '86.11%', maxDD: '+41.27%', ddPositive: true, tags: [['Steady & Sharp', 'Premium Winning Rate']], avatar: '/assets/rank-avatar1.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #ebf0fa 0%, rgba(251,252,255,0) 30%)' },
    { rank: 3, name: 'Bonediso', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }, { type: 'icon', src: '/assets/rank-icon2b.png' }], assets: 'Assets 500W+', return: '+3215.88%', positive: true, winRate: '79.63%', maxDD: '+22.55%', ddPositive: true, tags: [['Steady & Sharp', 'Premium RoR']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #faede6 0%, rgba(255,252,251,0) 30%)' },
    { rank: 4, name: 'TradeKing', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }], assets: 'Assets 300W+', return: '+1847.23%', positive: true, winRate: '73.08%', maxDD: '+14.32%', ddPositive: true, tags: [['Steady & Sharp', 'US Focused']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: null },
    { rank: 5, name: 'Boney', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }, { type: 'icon', src: '/assets/badge-16.png' }], assets: 'Assets 500W+', return: '+923.56%', positive: true, winRate: '65.22%', maxDD: '-8.91%', ddPositive: false, tags: [['Steady & Sharp', 'Options Trader']], avatar: '/assets/rank-avatar4.png', chartColor: '#08A866', gradientBg: null },
    { rank: 6, name: 'SilverFox', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }], assets: 'Assets 200W+', return: '+456.78%', positive: true, winRate: '57.14%', maxDD: '-15.67%', ddPositive: false, tags: [['Steady & Sharp', 'Bold Mover']], avatar: '/assets/rank-avatar3.png', chartColor: '#F04E35', gradientBg: null },
  ],
  'Options Play': [
    { rank: 1, name: 'SilverFox', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }], assets: 'Assets 200W+', return: '+6789.23%', positive: true, winRate: '74.19%', maxDD: '+28.44%', ddPositive: true, tags: [['Options Play', 'Bold Mover']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #fff3e0 0%, rgba(255,253,249,0) 30%)' },
    { rank: 2, name: 'Careolin', badges: [{ type: 'lv', text: 'LV8' }], assets: 'Assets 109W+', return: '+4521.67%', positive: true, winRate: '68.52%', maxDD: '-11.33%', ddPositive: false, tags: [['Options Play', 'High-Frequency Trading']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #ebf0fa 0%, rgba(251,252,255,0) 30%)' },
    { rank: 3, name: 'Boney', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }, { type: 'icon', src: '/assets/badge-16.png' }], assets: 'Assets 500W+', return: '+1234.56%', positive: true, winRate: '55.88%', maxDD: '-18.92%', ddPositive: false, tags: [['Options Play', 'Options Trader']], avatar: '/assets/rank-avatar4.png', chartColor: '#F04E35', gradientBg: 'linear-gradient(to bottom, #faede6 0%, rgba(255,252,251,0) 30%)' },
    { rank: 4, name: 'Terrancognita', badges: [{ type: 'super-discloser' }], assets: 'Assets 999W+', return: '+892.34%', positive: true, winRate: '52.17%', maxDD: '-25.61%', ddPositive: false, tags: [['Options Play', 'Premium RoR']], avatar: '/assets/rank-avatar1.png', chartColor: '#F04E35', gradientBg: null },
    { rank: 5, name: 'Bonediso', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }, { type: 'icon', src: '/assets/rank-icon2b.png' }], assets: 'Assets 500W+', return: '+567.89%', positive: true, winRate: '47.83%', maxDD: '-31.44%', ddPositive: false, tags: [['Options Play', 'Premium Winning Rate']], avatar: '/assets/rank-avatar2.png', chartColor: '#F04E35', gradientBg: null },
    { rank: 6, name: 'TradeKing', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }], assets: 'Assets 300W+', return: '+234.12%', positive: true, winRate: '42.86%', maxDD: '-38.77%', ddPositive: false, tags: [['Options Play', 'HK Focused']], avatar: '/assets/rank-avatar2.png', chartColor: '#F04E35', gradientBg: null },
    { rank: 7, name: 'LuckyDragon', badges: [{ type: 'icon', src: '/assets/badge-16.png' }], assets: 'Assets 50W+', return: '-12.45%', positive: false, winRate: '33.33%', maxDD: '-45.23%', ddPositive: false, tags: [['Options Play', 'Bold Mover']], avatar: '/assets/rank-avatar4.png', chartColor: '#F04E35', gradientBg: null },
  ],
  'US Focused': [
    { rank: 1, name: 'TradeKing', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }], assets: 'Assets 300W+', return: '+15678.92%', positive: true, winRate: '82.35%', maxDD: '+36.77%', ddPositive: true, tags: [['US Focused', 'Steady Gains']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #fff3e0 0%, rgba(255,253,249,0) 30%)' },
    { rank: 2, name: 'Terrancognita', badges: [{ type: 'super-discloser' }], assets: 'Assets 999W+', return: '+9845.61%', positive: true, winRate: '78.95%', maxDD: '+28.33%', ddPositive: true, tags: [['US Focused', 'Premium Winning Rate']], avatar: '/assets/rank-avatar1.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #ebf0fa 0%, rgba(251,252,255,0) 30%)' },
    { rank: 3, name: 'SilverFox', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }], assets: 'Assets 200W+', return: '+4532.18%', positive: true, winRate: '71.43%', maxDD: '-6.89%', ddPositive: false, tags: [['US Focused', 'Options Play']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #faede6 0%, rgba(255,252,251,0) 30%)' },
  ],
  'HK Focused': [
    { rank: 1, name: 'Bonediso', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }, { type: 'icon', src: '/assets/rank-icon2b.png' }], assets: 'Assets 500W+', return: '+7234.56%', positive: true, winRate: '88.24%', maxDD: '+42.11%', ddPositive: true, tags: [['HK Focused', 'Premium RoR']], avatar: '/assets/rank-avatar2.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #fff3e0 0%, rgba(255,253,249,0) 30%)' },
    { rank: 2, name: 'Careolin', badges: [{ type: 'lv', text: 'LV8' }], assets: 'Assets 109W+', return: '+3456.78%', positive: true, winRate: '76.47%', maxDD: '+19.55%', ddPositive: true, tags: [['HK Focused', 'High-Frequency Trading']], avatar: '/assets/rank-avatar3.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #ebf0fa 0%, rgba(251,252,255,0) 30%)' },
    { rank: 3, name: 'Boney', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }, { type: 'icon', src: '/assets/badge-16.png' }], assets: 'Assets 500W+', return: '+1567.89%', positive: true, winRate: '61.54%', maxDD: '-14.23%', ddPositive: false, tags: [['HK Focused', 'Options Trader']], avatar: '/assets/rank-avatar4.png', chartColor: '#F04E35', gradientBg: 'linear-gradient(to bottom, #faede6 0%, rgba(255,252,251,0) 30%)' },
  ],
  'Bold Mover': [
    { rank: 1, name: 'Boney', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }, { type: 'icon', src: '/assets/badge-16.png' }], assets: 'Assets 500W+', return: '+18923.45%', positive: true, winRate: '52.94%', maxDD: '-35.67%', ddPositive: false, tags: [['Bold Mover', 'Options Trader']], avatar: '/assets/rank-avatar4.png', chartColor: '#08A866', gradientBg: 'linear-gradient(to bottom, #fff3e0 0%, rgba(255,253,249,0) 30%)' },
    { rank: 2, name: 'SilverFox', badges: [{ type: 'icon', src: '/assets/badge-image66.png' }], assets: 'Assets 200W+', return: '+11245.67%', positive: true, winRate: '48.28%', maxDD: '-28.44%', ddPositive: false, tags: [['Bold Mover', 'Options Play']], avatar: '/assets/rank-avatar3.png', chartColor: '#F04E35', gradientBg: 'linear-gradient(to bottom, #ebf0fa 0%, rgba(251,252,255,0) 30%)' },
    { rank: 3, name: 'TradeKing', badges: [{ type: 'icon', src: '/assets/rank-icon2.png' }], assets: 'Assets 300W+', return: '+5678.12%', positive: true, winRate: '44.44%', maxDD: '-41.22%', ddPositive: false, tags: [['Bold Mover', 'US Focused']], avatar: '/assets/rank-avatar2.png', chartColor: '#F04E35', gradientBg: 'linear-gradient(to bottom, #faede6 0%, rgba(255,252,251,0) 30%)' },
    { rank: 4, name: 'Terrancognita', badges: [{ type: 'super-discloser' }], assets: 'Assets 999W+', return: '+2345.89%', positive: true, winRate: '41.67%', maxDD: '-52.33%', ddPositive: false, tags: [['Bold Mover', 'Premium RoR']], avatar: '/assets/rank-avatar1.png', chartColor: '#F04E35', gradientBg: null },
  ],
}

function MiniChart({ color }) {
  const isGreen = color === '#08A866'
  const strokeColor = color
  const fillId = `grad_${color.replace('#', '')}`
  const fillStart = isGreen ? 'rgba(8,168,102,0.3)' : 'rgba(240,78,53,0.3)'
  const fillEnd = isGreen ? 'rgba(8,168,102,0)' : 'rgba(240,78,53,0)'
  const d = "M80.5 0.5L77.22 9.66L75.01 7.41L73.21 2.9L69.17 11.58L66.47 8.74L63.89 15.18H61.27L58.78 18.15H56.43L53.11 10.98L49.71 13.07L45.53 10.98L43.06 12.18L42.23 13.53H39.3L36.31 15.83H34.02L28.9 17.21L27.13 22.75L25.1 26.69L23.01 29.05L22.34 31.06L19.21 27.15L16.8 29.05L14.73 31.42L12.08 30.31L10.9 28.26L6.75 27.5L0.5 34.1"
  const dFill = d + "V48.5H80.5V0.5Z"

  return (
    <svg width="80" height="48" viewBox="0 0 81 49" fill="none">
      <defs>
        <linearGradient id={fillId} x1="40.5" y1="0" x2="40.5" y2="48.5" gradientUnits="userSpaceOnUse">
          <stop stopColor={fillStart} />
          <stop offset="1" stopColor={fillEnd} />
        </linearGradient>
      </defs>
      <path d={dFill} fill={`url(#${fillId})`} />
      <path d={d} stroke={strokeColor} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

function StyleFilterModal({ isOpen, onClose, selectedStyle, onSelect }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[1000] flex items-end justify-center" onClick={onClose}>
      {/* Mask */}
      <div className="absolute inset-0" style={{ background: 'rgba(4,4,15,0.4)' }} />
      {/* Sheet */}
      <div className="relative bg-white rounded-t-[16px] w-full max-w-[375px] flex flex-col items-center justify-end animate-[slideUp_0.3s_ease]" onClick={e => e.stopPropagation()}>
        {/* Top handle bar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 8, paddingBottom: 12, width: '100%' }}>
          <div style={{ width: 35, height: 3, borderRadius: 2, background: '#ebecf1' }} />
        </div>
        {/* List items */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 14, paddingLeft: 15, paddingRight: 15, width: '100%', boxSizing: 'border-box' }}>
          {STYLES.map(style => (
            <div
              key={style}
              className="flex gap-[16px] h-[48px] items-center justify-center relative w-full cursor-pointer"
              onClick={() => onSelect(style)}
            >
              <div className="flex flex-1 gap-[8px] items-center min-w-0">
                <span className="font-normal text-[14px] text-[#2c2e3b] overflow-hidden text-ellipsis whitespace-nowrap" style={{ fontFamily: 'Roboto, sans-serif' }}>{style}</span>
              </div>
              {selectedStyle === style && (
                <div className="relative shrink-0 size-[18px]">
                  <img className="absolute block max-w-none size-full" style={{ inset: '17.26% 6.55%', width: '86.89%', height: '65.48%' }} src="/assets/icon-checkmark.svg" alt="" />
                </div>
              )}
              {/* Bottom divider */}
              <div className="absolute bottom-0 left-0 right-0 h-0" style={{ borderBottom: '0.5px solid rgba(0,0,0,0.1)' }} />
            </div>
          ))}
        </div>
        {/* Home indicator */}
        <div className="h-[34px] relative w-full">
          <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 flex h-[5px] items-center justify-center w-[139px]">
            <div className="h-[5px] rounded-[100px] w-[139px]" style={{ background: '#2c2e3b' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

function RankIcon({ rank }) {
  if (rank === 1) {
    return (
      <div className="overflow-clip relative shrink-0 size-[24px]">
        <div className="absolute left-1/2 -translate-x-1/2 h-[22px] top-[1px] w-[16.5px] overflow-clip">
          <img className="absolute block inset-0 max-w-none size-full" src="/assets/rank-icon1.svg" alt="" />
          <img className="absolute left-0 size-[16.5px] top-[5.5px] max-w-none" src="/assets/rank-icon1b.svg" alt="" />
        </div>
      </div>
    )
  }
  if (rank === 2) {
    return (
      <div className="overflow-clip relative shrink-0 size-[24px]">
        <div className="absolute left-1/2 -translate-x-1/2 h-[22px] top-[1px] w-[16.5px] overflow-clip">
          <img className="absolute block h-[7.333px] left-[0.92px] top-0 w-[14.667px] max-w-none" src="/assets/rank2-base.svg" alt="" />
          <img className="absolute left-0 size-[16.5px] top-[5.5px] max-w-none" src="/assets/rank2-e45.svg" alt="" />
          <img className="absolute left-[1.38px] size-[13.75px] top-[6.88px] max-w-none" src="/assets/rank2-sub.svg" alt="" />
          <img className="absolute left-[2.29px] size-[11.917px] top-[7.79px] max-w-none" src="/assets/rank2-e47.svg" alt="" />
          <span className="absolute left-1/2 -translate-x-1/2 top-[8.3px] font-bold text-[10px] text-[#2d2fb4] text-center">2</span>
        </div>
      </div>
    )
  }
  if (rank === 3) {
    return (
      <div className="overflow-clip relative shrink-0 size-[24px]">
        <div className="absolute left-1/2 -translate-x-1/2 h-[22px] top-[1px] w-[16.5px] overflow-clip">
          <img className="absolute block h-[7.333px] left-[0.92px] top-0 w-[14.667px] max-w-none" src="/assets/rank3-base.svg" alt="" />
          <img className="absolute left-0 size-[16.5px] top-[5.5px] max-w-none" src="/assets/rank3-e46.svg" alt="" />
          <img className="absolute left-[1.38px] size-[13.75px] top-[6.88px] max-w-none" src="/assets/rank3-sub.svg" alt="" />
          <img className="absolute left-[2.29px] size-[11.917px] top-[7.79px] max-w-none" src="/assets/rank3-e48.svg" alt="" />
          <span className="absolute left-1/2 -translate-x-1/2 top-[8.3px] font-bold text-[10px] text-[#9d4429] text-center">3</span>
        </div>
      </div>
    )
  }
  return (
    <div className="flex items-center justify-center shrink-0 size-[24px]">
      <span className="font-medium text-[16px] text-[#62657a] text-center">{rank}</span>
    </div>
  )
}

function App() {
  const [activeSecondaryTab, setActiveSecondaryTab] = useState('Ranking List')
  const [activePeriod, setActivePeriod] = useState('Yearly')
  const [selectedStyle, setSelectedStyle] = useState('All Style')
  const [showStyleModal, setShowStyleModal] = useState(false)
  const rankingTopRef = useRef(null)

  const scrollContentRef = useRef(null)

  const handlePeriodChange = (p) => {
    setActivePeriod(p)
    setSelectedStyle('All Style')
    if (rankingTopRef.current && scrollContentRef.current) {
      const container = scrollContentRef.current
      const card = rankingTopRef.current
      const cardTop = card.offsetTop - container.offsetTop
      // offset by sticky filter bar height (44px) + some padding (8px)
      container.scrollTo({ top: cardTop - 52, behavior: 'smooth' })
    }
  }

  const secondaryTabs = ['Ranking List', 'Guru List', 'For You', 'Latest']
  const periods = ['Yearly', 'Monthly', 'Weekly']

  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden">
      {/* Status Bar */}
      <div style={{ flexShrink: 0, height: 44, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', background: 'white' }}>
        <span style={{ fontFamily: '-apple-system, Roboto, sans-serif', fontWeight: 600, fontSize: 15, color: '#000' }}>9:41</span>
        <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          <svg width="17" height="11" viewBox="0 0 17 11" fill="none"><rect x="0" y="3" width="3" height="8" rx="1" fill="#2c2e3b"/><rect x="4.5" y="2" width="3" height="9" rx="1" fill="#2c2e3b"/><rect x="9" y="0.5" width="3" height="10.5" rx="1" fill="#2c2e3b"/><rect x="13.5" y="0" width="3" height="11" rx="1" fill="#2c2e3b"/></svg>
          <svg width="15" height="11" viewBox="0 0 15 11" fill="none"><path d="M7.5 2.5C9.3 2.5 10.9 3.2 12.1 4.3L13.5 2.9C11.9 1.4 9.8 0.5 7.5 0.5C5.2 0.5 3.1 1.4 1.5 2.9L2.9 4.3C4.1 3.2 5.7 2.5 7.5 2.5Z" fill="#2c2e3b"/><path d="M7.5 5.5C8.6 5.5 9.6 5.9 10.4 6.6L11.8 5.2C10.6 4.1 9.1 3.5 7.5 3.5C5.9 3.5 4.4 4.1 3.2 5.2L4.6 6.6C5.4 5.9 6.4 5.5 7.5 5.5Z" fill="#2c2e3b"/><path d="M7.5 8.5C8 8.5 8.4 8.7 8.7 9L7.5 10.5L6.3 9C6.6 8.7 7 8.5 7.5 8.5Z" fill="#2c2e3b"/></svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="2" stroke="#2c2e3b" strokeOpacity="0.35"/><rect x="2" y="2" width="18" height="8" rx="1" fill="#2c2e3b"/><path d="M23 4.5V7.5C23.8 7.2 24 6.5 24 6C24 5.5 23.8 4.8 23 4.5Z" fill="#2c2e3b" fillOpacity="0.4"/></svg>
        </div>
      </div>

      {/* Primary Tab - TBTabPrimary */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', height: 44, width: '100%', background: '#f9f9f9', position: 'relative' }}>
        <div style={{ display: 'flex', flex: 1, gap: 24, height: 44, alignItems: 'center', overflow: 'clip', paddingLeft: 15 }}>
          <span style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500, fontSize: 16, color: '#62657a', whiteSpace: 'nowrap' }}>Community</span>
          <span style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500, fontSize: 22, color: '#2c2e3b', whiteSpace: 'nowrap' }}>Trade Fee</span>
        </div>
        <div style={{ position: 'absolute', left: 220, top: 8, background: '#f9f9f9', display: 'flex', alignItems: 'center', paddingLeft: 10, paddingRight: 4 }}>
          <div style={{ height: 28, width: 50, overflow: 'clip', position: 'relative', borderRadius: 200, background: '#ebecf1' }}>
            <img src="/assets/ai-mask.svg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
            <img src="/assets/ai-text.svg" alt="" style={{ position: 'absolute', left: 31, top: 9.7, width: 10.3, height: 8.5 }} />
          </div>
        </div>
        <div style={{ display: 'flex', height: 40, alignItems: 'center', justifyContent: 'center', paddingLeft: 22, paddingRight: 11, paddingTop: 4, paddingBottom: 4 }}>
          <img src="/assets/icon-search-new.svg" alt="" style={{ width: 18, height: 18 }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40 }}>
          <img src="/assets/icon-community-new.svg" alt="" style={{ width: 18, height: 18 }} />
        </div>
      </div>

      {/* Secondary Tab - TBTabSecondary */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 24, paddingLeft: 15, height: 44, background: 'white', borderBottom: '0.5px solid rgba(0,0,0,0.1)', overflowX: 'auto', width: '100%' }}>
        {secondaryTabs.map(tab => (
          <div
            key={tab}
            style={{ display: 'flex', flexDirection: 'column', gap: 8.5, height: 44, alignItems: 'center', justifyContent: 'flex-end', flexShrink: 0, cursor: 'pointer' }}
            onClick={() => setActiveSecondaryTab(tab)}
          >
            <span style={{
              fontFamily: 'Roboto, sans-serif',
              fontWeight: 500,
              fontSize: 16,
              color: activeSecondaryTab === tab ? '#2c2e3b' : '#62657a',
              whiteSpace: 'nowrap',
              lineHeight: 'normal',
            }}>{tab}</span>
            {activeSecondaryTab === tab && (
              <div style={{ width: 16, height: 3, borderRadius: 9, background: '#2c2e3b', flexShrink: 0 }} />
            )}
            {activeSecondaryTab !== tab && (
              <div style={{ width: 16, height: 3, flexShrink: 0 }} />
            )}
          </div>
        ))}
      </div>

      {/* Scrollable Content - fills remaining height */}
      <div ref={scrollContentRef} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
        {/* Banner - single image from Figma */}
        <div className="w-full h-[120px] relative">
          <img className="absolute inset-0 w-full h-full object-cover" src="/assets/banner.png" alt="" />
        </div>

        {/* 名人栏目 - Module Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 16 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', paddingLeft: 15, paddingRight: 15, paddingTop: 12.5, paddingBottom: 12.5, background: 'white' }}>
            <span style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500, fontSize: 18, color: '#2c2e3b' }}>Module Column</span>
          </div>

          <div className="flex gap-[10px] overflow-x-auto pb-[4px]" style={{ WebkitOverflowScrolling: 'touch' }}>
            {GURUS.map((guru, idx) => (
              <div
                key={idx}
                style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', padding: '12px 8px', borderRadius: 8, flexShrink: 0, width: idx < 2 ? 150 : 140, background: '#f9f9f9', border: '0.5px solid rgba(0,0,0,0.1)', marginLeft: idx === 0 ? 15 : 0, marginRight: idx === GURUS.length - 1 ? 15 : 0, boxSizing: 'border-box' }}
              >
                <div className="flex flex-col items-end relative w-[72px]">
                  <div className="w-full aspect-square relative">
                    <img className="absolute inset-[-0.69%] block max-w-none size-[101.38%] rounded-full object-cover" src={guru.avatar} alt="" />
                  </div>
                </div>
                <div className="flex flex-col gap-[8px] items-start w-full">
                  <p className="font-medium text-[14px] text-[#2c2e3b] text-center w-full" style={{ fontFamily: 'Roboto, sans-serif' }}>{guru.name}</p>
                  <div className="flex gap-[4px] items-center justify-center w-full">
                    <span className="font-medium text-[18px] text-[#08a866] text-center whitespace-nowrap" style={{ fontFamily: 'Roboto, sans-serif' }}>{guru.return}</span>
                    <div style={{ border: '0.5px solid #a6a9b6', borderRadius: 2, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 2px' }}>
                      <span className="font-normal text-[10px] text-[#62657a] text-center whitespace-nowrap" style={{ fontFamily: 'Roboto, sans-serif' }}>{guru.period}</span>
                    </div>
                  </div>
                  <div className="w-full" style={{ height: 0, borderTop: '0.5px solid rgba(0,0,0,0.1)' }} />
                  <div className="flex flex-col gap-[4px] w-full text-[12px] whitespace-nowrap">
                    <div className="flex items-start justify-between w-full">
                      <span className="font-normal text-[#62657a]" style={{ fontFamily: 'Roboto, sans-serif' }}>Win%</span>
                      <span className="font-medium text-[#2c2e3b]" style={{ fontFamily: 'Roboto, sans-serif' }}>{guru.winRate}</span>
                    </div>
                    <div className="flex items-start justify-between w-full">
                      <span className="font-normal text-[#62657a]" style={{ fontFamily: 'Roboto, sans-serif' }}>Max DD</span>
                      <span className="font-medium" style={{ fontFamily: 'Roboto, sans-serif', color: guru.ddPositive ? '#08a866' : '#f04e35' }}>{guru.maxDD}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 排行榜 - Ranking List */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', paddingLeft: 15, paddingRight: 15, paddingTop: 16, paddingBottom: 12.5, width: '100%', background: 'white', boxSizing: 'border-box' }}>
            <div style={{ display: 'flex', flex: '1 1 0', gap: 8, alignItems: 'center', minWidth: 0 }}>
              <span style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500, fontSize: 18, color: '#2c2e3b', whiteSpace: 'nowrap' }}>Ranking List</span>
              <div style={{ width: 18, height: 18, position: 'relative' }}>
                <img style={{ position: 'absolute', inset: '2.98%', maxWidth: 'none', display: 'block', width: '94.04%', height: '94.04%' }} src="/assets/icon-info.svg" alt="" />
              </div>
            </div>
          </div>

          {/* Filter - sticky under secondary tab */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start', position: 'sticky', top: 0, zIndex: 50, width: '100%', background: 'white' }}>
            <div style={{ display: 'flex', height: 44, alignItems: 'center', width: '100%' }}>
              <div style={{ display: 'flex', flex: 1, gap: 10, height: 44, alignItems: 'center', overflow: 'clip', paddingLeft: 15 }}>
                {periods.map(p => (
                  <button
                    key={p}
                    style={{
                      display: 'flex', alignItems: 'center', padding: '6px 12px', borderRadius: 4, flexShrink: 0, cursor: 'pointer',
                      border: activePeriod === p ? '0.5px solid rgba(0,0,0,0.3)' : 'none',
                      background: activePeriod === p ? 'transparent' : 'rgba(0,0,0,0.04)',
                    }}
                    onClick={() => handlePeriodChange(p)}
                  >
                    <span
                      className="text-[14px] whitespace-nowrap"
                      style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontWeight: activePeriod === p ? 500 : 400,
                        color: activePeriod === p ? '#2c2e3b' : '#62657a',
                      }}
                    >{p}</span>
                  </button>
                ))}
              </div>
            </div>
            <div
              style={{ position: 'absolute', display: 'flex', gap: 4, alignItems: 'center', justifyContent: 'flex-end', right: 15, top: 14, cursor: 'pointer' }}
              onClick={() => setShowStyleModal(true)}
            >
              <span style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 400, fontSize: 14, color: '#62657a', whiteSpace: 'nowrap' }}>{selectedStyle}</span>
              <div style={{ position: 'relative', width: 14, height: 14 }}>
                <img style={{ position: 'absolute', inset: '29.76% 13.69%', maxWidth: 'none', display: 'block', width: '72.62%', height: '40.48%' }} src="/assets/icon-arrow-down.svg" alt="" />
              </div>
            </div>
          </div>

          {/* Ranking Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start', paddingTop: 16, paddingBottom: 16, width: '100%' }}>
            {(selectedStyle === 'All Style'
              ? (RANKINGS_BY_PERIOD[activePeriod] || [])
              : (STYLE_RANKINGS[selectedStyle] || [])
            ).map((item, index) => {
              const isTop3 = item.rank <= 3

              return (
                <div
                  key={item.rank}
                  ref={index === 0 ? rankingTopRef : undefined}
                  className="flex flex-col items-start overflow-clip w-full"
                  style={{
                    ...(isTop3 && item.gradientBg ? { background: item.gradientBg, paddingTop: 16, borderRadius: 12 } : {}),
                    ...(!isTop3 ? { paddingLeft: 15, paddingRight: 15 } : {}),
                  }}
                >
                  <div className="flex flex-col gap-[12px] items-start w-full" style={{ padding: isTop3 ? '0 15px' : 0 }}>
                    {/* Header */}
                    <div className="flex gap-[8px] items-center overflow-clip w-full">
                      <RankIcon rank={item.rank} />
                      <div className="flex flex-col items-start shrink-0">
                        <img className="block size-[32px] max-w-none rounded-full object-cover" src={item.avatar} alt="" />
                      </div>
                      <div className="flex flex-col flex-1 gap-[4px] items-start min-w-0">
                        <div className="flex gap-[4px] items-center w-full">
                          <span className="font-medium text-[14px] text-[#2c2e3b] overflow-hidden text-ellipsis whitespace-nowrap" style={{ fontFamily: 'Roboto, sans-serif' }}>{item.name}</span>
                          {item.badges.map((badge, bi) => {
                            if (badge.type === 'super-discloser') {
                              return (
                                <div key={bi} className="h-[16px] overflow-clip relative shrink-0 w-[83px]">
                                  <div className="absolute bg-[#fcf6e5] flex h-[14px] items-center justify-center left-[8px] pl-[10px] pr-[2px] rounded-[3px] top-[1px]">
                                    <span className="font-normal text-[9px] text-[#885600] whitespace-nowrap" style={{ fontFamily: 'Roboto, sans-serif' }}>Super Discloser</span>
                                  </div>
                                  <div className="absolute left-0 top-1/2 -translate-y-1/2 size-[16px]">
                                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[14.282px] w-[15.2px]">
                                      <img className="absolute inset-0 max-w-none size-full" src="/assets/badge-polygon3.svg" alt="" />
                                      <img className="absolute left-[2.24px] top-[1.73px] size-[10.813px] max-w-none" src="/assets/badge-polygon2.svg" alt="" />
                                      <img className="absolute left-[5px] top-[3.57px] h-[6.733px] w-[5.275px] max-w-none" src="/assets/badge-s.svg" alt="" />
                                    </div>
                                  </div>
                                </div>
                              )
                            }
                            if (badge.type === 'icon') return <img key={bi} className="shrink-0 size-[16px] object-cover" src={badge.src} alt="" />
                            if (badge.type === 'lv') {
                              return (
                                <div key={bi} className="h-[16px] overflow-clip relative shrink-0 w-[37px]">
                                  <img className="absolute inset-[12.5%_0_12.5%_24.32%] max-w-none" style={{ width: '74.88%', height: '75%' }} src="/assets/lv8-1.svg" alt="" />
                                  <span className="absolute font-medium text-[10px] text-[#9a621a] left-1/2 -translate-x-1/2 top-[3px]" style={{ fontFamily: 'Roboto, sans-serif' }}>{badge.text}</span>
                                  <img className="absolute inset-[2.65%_59.31%_5.1%_0.8%] max-w-none" style={{ width: '39.89%', height: '92.25%' }} src="/assets/lv8-2.svg" alt="" />
                                </div>
                              )
                            }
                            return null
                          })}
                        </div>
                        <span className="font-normal text-[12px] text-[#62657a] whitespace-nowrap" style={{ fontFamily: 'Roboto, sans-serif' }}>{item.assets}</span>
                      </div>

                      {/* Follow button */}
                      <div className="flex gap-[4px] h-[24px] items-center justify-center min-w-[40px] rounded-[4px] shrink-0 w-[64px] cursor-pointer" style={{ border: '0.5px solid rgba(0,0,0,0.3)', background: 'transparent' }}>
                        <div className="relative shrink-0 size-[12px]">
                          <img className="absolute inset-[8.02%] max-w-none block" style={{ width: '83.96%', height: '83.96%' }} src="/assets/icon-add.svg" alt="" />
                        </div>
                        <span className="font-normal text-[12px] text-[#2c2e3b] text-center whitespace-nowrap" style={{ fontFamily: 'Roboto, sans-serif' }}>Follow</span>
                      </div>
                    </div>

                    {/* Data card */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start', justifyContent: 'center', overflow: 'clip', padding: '12px 12px 16px 12px', borderRadius: 8, width: '100%', background: '#f9f9f9', boxSizing: 'border-box' }}>
                      <div className="flex gap-[8px] items-center w-full">
                        <div className="flex flex-col flex-1 gap-[12px] items-start min-w-0 whitespace-nowrap">
                          <span className="font-medium text-[22px]" style={{ fontFamily: 'Roboto, sans-serif', color: item.positive ? '#08a866' : '#f04e35' }}>{item.return}</span>
                          <div className="flex gap-[12px] h-[16px] items-start text-[13px] w-full">
                            <div className="flex gap-[4px] items-start shrink-0">
                              <span className="font-normal text-[#62657a]" style={{ fontFamily: 'Roboto, sans-serif' }}>Win%</span>
                              <span className="font-medium text-[#2c2e3b]" style={{ fontFamily: 'Roboto, sans-serif' }}>{item.winRate}</span>
                            </div>
                            <div className="flex gap-[4px] items-start shrink-0">
                              <span className="font-normal text-[#62657a]" style={{ fontFamily: 'Roboto, sans-serif' }}>Max DD</span>
                              <span className="font-medium" style={{ fontFamily: 'Roboto, sans-serif', color: item.ddPositive ? '#08a866' : '#f04e35' }}>{item.maxDD}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center justify-center overflow-clip shrink-0 w-[80px]">
                          <MiniChart color={item.chartColor} />
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-col gap-[8px] items-start w-full">
                        {item.tags.map((row, ri) => (
                          <div key={ri} className="flex gap-[8px] items-center">
                            {row.map(tag => (
                              <div key={tag} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2px 4px', borderRadius: 2, flexShrink: 0, background: 'rgba(98,101,122,0.08)' }}>
                                <span style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 400, fontSize: 12, color: '#62657a', textAlign: 'center', whiteSpace: 'nowrap' }}>{tag}</span>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div style={{ height: 32 }} />
        </div>
      </div>

      {/* Bottom Tab Bar - fixed */}
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', width: '100%', background: 'white', borderTop: '0.5px solid rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {[
            { icon: '/assets/tab-home.svg', label: 'Home' },
            { icon: '/assets/tab-quotes.svg', label: 'Quotes' },
            { icon: '/assets/tab-wealth.svg', label: 'Wealth' },
            { icon: '/assets/tab-community-on.svg', label: 'Community', active: true },
            { icon: '/assets/tab-portfolio.svg', label: 'Portfolio' },
            { icon: '/assets/tab-profile.svg', label: 'Profile' },
          ].map(tab => (
            <div key={tab.label} style={{ display: 'flex', flex: '1 0 0', flexDirection: 'column', height: 48, alignItems: 'center', justifyContent: 'center', minWidth: 0, padding: '8px 0', cursor: 'pointer' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 30, height: 30 }}>
                <img src={tab.icon} alt="" style={{ width: 24, height: 24 }} />
              </div>
              <span style={{ fontFamily: 'Roboto, sans-serif', fontWeight: tab.active ? 500 : 400, fontSize: 12, color: tab.active ? '#2c2e3b' : '#62657a', textAlign: 'center', whiteSpace: 'nowrap' }}>{tab.label}</span>
            </div>
          ))}
        </div>
        {/* Home Indicator */}
        <div style={{ height: 34, position: 'relative', width: '100%', background: 'white' }}>
          <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', width: 139, height: 5, borderRadius: 100, background: '#2c2e3b' }} />
        </div>
      </div>

      <StyleFilterModal
        isOpen={showStyleModal}
        onClose={() => setShowStyleModal(false)}
        selectedStyle={selectedStyle}
        onSelect={(style) => {
          setSelectedStyle(style)
          setShowStyleModal(false)
          setTimeout(() => {
            if (rankingTopRef.current && scrollContentRef.current) {
              const container = scrollContentRef.current
              const card = rankingTopRef.current
              const cardTop = card.offsetTop - container.offsetTop
              container.scrollTo({ top: cardTop - 52, behavior: 'smooth' })
            }
          }, 50)
        }}
      />
    </div>
  )
}

export default App
