// ============================================================
// Finmodel — mock data (no backend)
// ============================================================

export const USER_EMAIL = '231198@astanait.edu.kz'

// ---- Formatters (ru-RU) ----
const numberFmt = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 0,
})

export function formatMoney(value, currency = '₸') {
  const sign = value < 0 ? '−' : ''
  return `${sign}${numberFmt.format(Math.abs(Math.round(value)))} ${currency}`
}

export function formatPercent(value) {
  return `${value.toLocaleString('ru-RU', { maximumFractionDigits: 1 })}%`
}

// ---- Projects ----
export const projects = [
  {
    id: 'coffee',
    name: 'Сеть кофеен «Тёплый угол»',
    currency: '₸',
    kpis: {
      npv: 14_820_000,
      irr: 38.4,
      pi: 1.74,
      pp: '2 г. 4 мес.',
      dpp: '3 г. 1 мес.',
      paysOff: true,
    },
    source: {
      startYear: 2026,
      period: '5 лет',
      capital: 9_500_000,
      taxScheme: 'УСН «Доходы» 6%',
      discountRate: 18,
    },
    cashflow: [
      { year: 2026, value: -9_500_000 },
      { year: 2027, value: -1_200_000 },
      { year: 2028, value: 4_600_000 },
      { year: 2029, value: 8_900_000 },
      { year: 2030, value: 12_400_000 },
    ],
  },
  {
    id: 'saas',
    name: 'SaaS-сервис аналитики «Метрика+»',
    currency: '₸',
    kpis: {
      npv: 47_300_000,
      irr: 61.2,
      pi: 2.38,
      pp: '1 г. 9 мес.',
      dpp: '2 г. 5 мес.',
      paysOff: true,
    },
    source: {
      startYear: 2026,
      period: '5 лет',
      capital: 21_000_000,
      taxScheme: 'ОСН (IT-льгота)',
      discountRate: 22,
    },
    cashflow: [
      { year: 2026, value: -21_000_000 },
      { year: 2027, value: -4_800_000 },
      { year: 2028, value: 11_200_000 },
      { year: 2029, value: 26_500_000 },
      { year: 2030, value: 39_000_000 },
    ],
  },
  {
    id: 'farm',
    name: 'Тепличное хозяйство «Зелёный гектар»',
    currency: '₸',
    kpis: {
      npv: -3_140_000,
      irr: 11.6,
      pi: 0.86,
      pp: 'не окупается',
      dpp: 'не окупается',
      paysOff: false,
    },
    source: {
      startYear: 2026,
      period: '6 лет',
      capital: 18_700_000,
      taxScheme: 'ЕСХН 6%',
      discountRate: 16,
    },
    cashflow: [
      { year: 2026, value: -18_700_000 },
      { year: 2027, value: -6_300_000 },
      { year: 2028, value: -1_900_000 },
      { year: 2029, value: 2_100_000 },
      { year: 2030, value: 3_400_000 },
      { year: 2031, value: 4_200_000 },
    ],
  },
  {
    id: 'fitness',
    name: 'Фитнес-студия «Импульс»',
    currency: '₸',
    kpis: {
      npv: 6_540_000,
      irr: 27.9,
      pi: 1.41,
      pp: '3 г. 0 мес.',
      dpp: '3 г. 8 мес.',
      paysOff: true,
    },
    source: {
      startYear: 2025,
      period: '5 лет',
      capital: 7_800_000,
      taxScheme: 'УСН «Доходы−расходы» 15%',
      discountRate: 19,
    },
    cashflow: [
      { year: 2025, value: -7_800_000 },
      { year: 2026, value: -900_000 },
      { year: 2027, value: 2_300_000 },
      { year: 2028, value: 4_100_000 },
      { year: 2029, value: 5_700_000 },
    ],
  },
]

// ---- Landing: ready-made solution templates ----
export const templates = [
  { id: 't-coffee', icon: 'sales', name: 'Кофейня', tag: 'Общепит', meta: '5 лет · 24 параметра' },
  { id: 't-saas', icon: 'charts', name: 'SaaS-сервис', tag: 'IT', meta: '5 лет · 31 параметр' },
  { id: 't-prod', icon: 'cost', name: 'Производство', tag: 'Промышленность', meta: '7 лет · 42 параметра' },
  { id: 't-retail', icon: 'finance', name: 'Розничный магазин', tag: 'Торговля', meta: '5 лет · 27 параметров' },
  { id: 't-farm', icon: 'assets', name: 'Тепличное хозяйство', tag: 'Агро', meta: '6 лет · 35 параметров' },
  { id: 't-fit', icon: 'staff', name: 'Фитнес-студия', tag: 'Услуги', meta: '5 лет · 22 параметра' },
]

// ---- Landing: export formats ----
export const exportFormats = [
  { ext: 'DOCX', name: 'Word', desc: 'Инвестиционное резюме для банка', tone: 'blue' },
  { ext: 'PDF', name: 'PDF', desc: 'Презентация проекта для инвестора', tone: 'red' },
  { ext: 'XLSX', name: 'Excel', desc: 'Полная финансовая модель с формулами', tone: 'green' },
]

// ---- Builder sections (9) ----
// locked === false → unlocked form; locked === true → 599 ₸ paywall
export const builderSections = [
  { id: 'sales', label: 'Продажи', icon: 'sales', locked: false },
  { id: 'cost', label: 'Себестоимость', icon: 'cost', locked: false },
  { id: 'expenses', label: 'Затраты', icon: 'expenses', locked: true },
  { id: 'assets', label: 'Активы', icon: 'assets', locked: true },
  { id: 'staff', label: 'Персонал', icon: 'staff', locked: true },
  { id: 'finance', label: 'Финансирование', icon: 'finance', locked: true },
  { id: 'reports', label: 'Отчеты', icon: 'reports', locked: true },
  { id: 'charts', label: 'Графики', icon: 'charts', locked: true },
  { id: 'summary', label: 'Резюме проекта', icon: 'summary', locked: false },
]
