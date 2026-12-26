import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext.jsx';
import { PageGate, EmptyOperationsState } from '../components/StateViews.jsx';
import { PageHeader, PeriodChip, IconBadge, formatMonth } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import OperationRow from '../components/OperationRow.jsx';
import { DonutChart, StackedBar } from '../components/Charts.jsx';
import { deriveStats, formatMoney, greeting } from '../lib/finance.js';

function BalanceHero({ stats, month }) {
  const [hidden, setHidden] = useState(false);
  const quick = [
    { to: '/operations/new?type=expense', icon: 'plus', label: 'Расход' },
    { to: '/operations/new?type=income', icon: 'arrow-down-left', label: 'Доход' },
    { to: '/analytics', icon: 'chart', label: 'Аналитика' },
    { to: '/operations', icon: 'list', label: 'Операции' }
  ];
  return (
    <section className="balance-hero" aria-label="Текущий баланс">
      <span className="hero-orb hero-orb--one" aria-hidden="true" />
      <span className="hero-orb hero-orb--two" aria-hidden="true" />
      <span className="hero-orb hero-orb--three" aria-hidden="true" />
      <div className="hero-top">
        <p className="hero-greeting">{greeting()}</p>
        <p className="hero-period">{formatMonth(month, { fullYear: true })}</p>
      </div>
      <p className="hero-label">Текущий баланс</p>
      <div className="hero-balance-row">
        <strong className="hero-balance">{hidden ? '•• ••• ₽' : formatMoney(stats.balance)}</strong>
        <button type="button" className="hero-eye" onClick={() => setHidden(v => !v)} aria-label={hidden ? 'Показать баланс' : 'Скрыть баланс'} aria-pressed={hidden}>
          <Icon name={hidden ? 'eye-off' : 'eye'} size={21} stroke={1.8} />
        </button>
      </div>
      <div className="hero-stats">
        <div><span>Доходы</span><strong>{formatMoney(stats.income)}</strong></div>
        <span className="hero-stats__rule" aria-hidden="true" />
        <div><span>Расходы</span><strong>{formatMoney(stats.expense)}</strong></div>
      </div>
      <div className="hero-quick">
        {quick.map(q => (
          <Link key={q.label} to={q.to} className="hero-action">
            <span className="hero-action__circle"><Icon name={q.icon} size={20} stroke={1.9} /></span>
            <span>{q.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function CategoryDonutCard({ stats }) {
  const visible = stats.categories.filter(c => c.amount > 0);
  return (
    <section className="panel category-panel reveal-card" style={{ '--i': 2 }} aria-labelledby="overview-cats-title">
      <h2 id="overview-cats-title" className="panel-title">Траты по категориям</h2>
      <div className="donut-layout">
        <div className="donut-wrap donut-wrap--overview">
          <DonutChart segments={visible} size={160} label="Расходы по категориям" />
          <div className="donut-center"><strong>{formatMoney(stats.expense)}</strong><span>расходы</span></div>
        </div>
        <ul className="cat-legend">
          {stats.categories.map(c => (
            <li key={c.id}><span className="legend-dot" style={{ background: c.color }} /><span>{c.label}</span><strong>{formatMoney(c.amount)}</strong></li>
          ))}
        </ul>
      </div>
      <Link to="/analytics" className="panel-link category-panel__link">Вся аналитика <Icon name="chevron-right" size={16} /></Link>
    </section>
  );
}

function SummaryCard({ stats, previous }) {
  const spent = stats.income > 0 ? Math.round((stats.expense / stats.income) * 100) : 0;
  const saved = stats.income > 0 ? 100 - spent : 0;
  return (
    <section className="panel summary-panel reveal-card" style={{ '--i': 3 }} aria-labelledby="summary-title">
      <h2 id="summary-title" className="panel-title">Итоги декабря</h2>
      <strong className="summary-total">{formatMoney(stats.left)}</strong>
      <p className="summary-caption">осталось от дохода</p>
      <StackedBar parts={[{ value: stats.expense, color: 'var(--accent)', name: 'Потрачено' }, { value: stats.left, color: 'var(--cyan)', name: 'Сохранено' }]} label={`Потрачено ${spent}%, сохранено ${saved}%`} />
      <div className="summary-legend">
        <span><i style={{ background: 'var(--accent)' }} />Потрачено {spent}%</span>
        <span><i style={{ background: 'var(--cyan)' }} />Сохранено {saved}%</span>
      </div>
      <div className="summary-rows">
        <div><span>Доходы</span><strong>{formatMoney(stats.income)}</strong></div>
        <div><span>Расходы</span><strong>{formatMoney(stats.expense)}</strong></div>
      </div>
      <div className={'summary-diff' + (stats.expenseBelowPrev ? '' : ' is-up')}>
        <Icon name={stats.expenseBelowPrev ? 'arrow-down' : 'arrow-up'} size={18} stroke={2.1} />
        <div>
          <span>Расходы {previous ? (stats.expenseBelowPrev ? 'ниже' : 'выше') + ` ${formatMonth(previous)}` : 'за период'}</span>
          <strong>{previous ? `на ${formatMoney(stats.expenseChange)} · ${stats.expenseChangePct}%` : 'Данных за прошлый месяц нет'}</strong>
        </div>
      </div>
    </section>
  );
}

function MobileSpendCard({ stats, month }) {
  const top = [...stats.categories].filter(c => c.amount > 0).sort((a, b) => b.amount - a.amount).slice(0, 3);
  return (
    <section className="panel mobile-spend reveal-card" style={{ '--i': 4 }} aria-labelledby="mobile-spend-title">
      <div className="mobile-spend__head"><h2 id="mobile-spend-title">Траты за {formatMonth(month)}</h2><strong>{formatMoney(stats.expense)}</strong></div>
      <StackedBar parts={stats.categories.map(c => ({ value: c.amount, color: c.color, name: c.label }))} label={`Структура расходов за ${formatMonth(month)}`} />
      <div className="mobile-spend__legend">
        {top.map(c => <span key={c.id}><i style={{ background: c.color }} />{c.label} {c.pct}%</span>)}
      </div>
      <Link to="/analytics" className="panel-link">Все категории <Icon name="chevron-right" size={16} /></Link>
    </section>
  );
}

function OverviewContent() {
  const { transactions, month, loadDemoData, showToast } = useFinance();
  const [busyDemo, setBusyDemo] = useState(false);
  const selectedTransactions = useMemo(() => transactions.filter(op => String(op.date).slice(0, 7) === month), [transactions, month]);
  const currentStats = useMemo(() => deriveStats(selectedTransactions), [selectedTransactions]);
  const previous = useMemo(() => {
    const [year, monthNumber] = month.split('-').map(Number);
    const earlier = monthNumber === 1 ? `${year - 1}-12` : `${year}-${String(monthNumber - 1).padStart(2, '0')}`;
    return transactions.some(op => String(op.date).slice(0, 7) === earlier) ? earlier : null;
  }, [transactions, month]);
  const recent = useMemo(() => [...selectedTransactions].sort((a, b) => `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`)).slice(0, 5), [selectedTransactions]);
  const loaded = transactions.length > 0;
  async function handleDemo() {
    setBusyDemo(true);
    try { await loadDemoData(); } catch (error) { showToast(error?.message || 'Не удалось загрузить демо-данные', 'error'); } finally { setBusyDemo(false); }
  }
  if (!loaded) {
    return (
      <div className="page overview-page is-empty">
        <PageHeader className="page-head--overview" title={greeting()} subtitle={formatMonth(month, { fullYear: true })} right={<PeriodChip label="Период обзора" />} />
        <div className="overview-empty">
          <EmptyOperationsState onDemo={handleDemo} busyDemo={busyDemo} />
        </div>
      </div>
    );
  }
  return (
    <div className="page overview-page has-data">
      <PageHeader className="page-head--overview" title={greeting()} subtitle={`Вот как обстоят дела за ${formatMonth(month)}`} right={<PeriodChip label="Период обзора" />} />
      <div className="overview-grid">
        <div className="overview-main">
          <BalanceHero stats={currentStats} month={month} />
          <section className="panel recent-panel reveal-card" style={{ '--i': 1 }} aria-labelledby="recent-title">
            <div className="panel-head"><h2 id="recent-title" className="panel-title">Последние операции</h2><Link to="/operations" className="panel-link">Все операции <Icon name="chevron-right" size={16} /></Link></div>
            {recent.length ? <div className="recent-list">{recent.map(op => <OperationRow key={op.id} op={op} />)}</div> : <p className="recent-foot">За {formatMonth(month, { fullYear: true })} операций нет.</p>}
            {selectedTransactions.length ? <p className="recent-foot">Показано {recent.length} из {selectedTransactions.length} операций</p> : null}
          </section>
        </div>
        <aside className="overview-aside" aria-label={`Сводка за ${formatMonth(month)}`}>
          <CategoryDonutCard stats={currentStats} />
          <SummaryCard stats={currentStats} previous={previous} />
        </aside>
        <div className="overview-mobile-only"><MobileSpendCard stats={currentStats} month={month} /></div>
      </div>
    </div>
  );
}

export default function OverviewPage() {
  return <PageGate variant="overview"><OverviewContent /></PageGate>;
}
