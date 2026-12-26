import { useMemo, useState } from 'react';
import { useFinance } from '../context/FinanceContext.jsx';
import { PageGate, EmptyOperationsState } from '../components/StateViews.jsx';
import { PageHeader, PeriodChip, formatMonth } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import { DonutChart, LineChart } from '../components/Charts.jsx';
import { useIsMobile } from '../lib/useMediaQuery.js';
import { deriveStats, formatMoney, historyFromStats } from '../lib/finance.js';

function AnalyticsContent() {
  const { transactions, categories, month, loadDemoData, showToast } = useFinance();
  const isMobile = useIsMobile();
  const [busyDemo, setBusyDemo] = useState(false);
  const selectedTransactions = useMemo(() => transactions.filter(op => String(op.date).slice(0, 7) === month), [transactions, month]);
  const stats = useMemo(() => deriveStats(selectedTransactions, categories), [selectedTransactions, categories]);
  const history = useMemo(() => historyFromStats(stats, month), [stats, month]);
  const monthTitle = formatMonth(month, { fullYear: true });
  const monthName = formatMonth(month);
  const previous = useMemo(() => {
    const [year, monthNumber] = month.split('-').map(Number);
    const priorMonth = monthNumber === 1 ? `${year - 1}-12` : `${year}-${String(monthNumber - 1).padStart(2, '0')}`;
    return transactions.some(op => String(op.date).slice(0, 7) === priorMonth) ? priorMonth : null;
  }, [transactions, month]);
  const monthIn = formatMonth(month).replace(/([ьй])$/, 'е').replace(/т$/, 'те');
  const previousMonth = previous && formatMonth(previous, previous.slice(0, 4) !== month.slice(0, 4) ? { fullYear: true } : {});
  async function handleDemo() {
    setBusyDemo(true);
    try { await loadDemoData(); } catch (error) { showToast(error?.message || 'Не удалось загрузить демо-данные', 'error'); } finally { setBusyDemo(false); }
  }

  const header = <PageHeader className="page-head--analytics" title="Аналитика" subtitle={`Структура расходов и динамика доходов за ${monthName}`} right={<PeriodChip label="Период аналитики" />} />;

  if (transactions.length === 0) {
    return <div className="page analytics-page is-empty">{header}<EmptyOperationsState onDemo={handleDemo} busyDemo={busyDemo} /></div>;
  }

  const labels = history.map(h => h.label);
  const incomeSeries = history.map(h => h.income);
  const expenseSeries = history.map(h => h.expense);
  const maxVal = Math.max(120, ...incomeSeries, ...expenseSeries);
  const yMax = Math.ceil(maxVal / 30) * 30;
  const ticks = [0, 30, 60, 90, 120, 150, 180].filter(t => t <= yMax);
  const visibleCats = stats.categories.filter(c => c.amount > 0);
  const prevIncomes = history.slice(0, -1).map(h => h.income);
  const isMaxIncome = stats.income / 1000 >= Math.max(...prevIncomes);
  const last = history.slice(-4).map(h => h.income);
  const growing = last.length === 4 && last[1] < last[2] && last[2] < last[3];
  const trend = !previousMonth ? 'Нет данных о прошлом месяце' : `${stats.expenseBelowPrev ? '−' : '+'}${stats.expenseChangePct}% к ${previousMonth}`;
  const chartWidth = isMobile ? 326 : 608;
  const chartHeight = isMobile ? 154 : 360;
  const chartLabel = isMobile ? 9.2 : 10.5;
  const donutSize = isMobile ? 154 : 260;

  return (
    <div className="page analytics-page">
      {header}
      <section className="panel analytics-summary reveal-card" style={{ '--i': 0 }} aria-label={`Итоги за ${monthName}`}>
        <h2 className="panel-title">Итоги за {monthName}</h2>
        <div className="analytics-stats">
          <div><i style={{ background: 'var(--positive)' }} /><span>Доходы</span><strong>{formatMoney(stats.income)}</strong></div>
          <div><i style={{ background: 'var(--cyan)' }} /><span>Расходы</span><strong>{formatMoney(stats.expense)}</strong></div>
          <div><i style={{ background: 'var(--accent)' }} /><span>Остаток</span><strong>{formatMoney(stats.left)}</strong></div>
        </div>
        <span className="analytics-trend">{trend}</span>
      </section>

      <div className="analytics-grid">
        <section className="panel analytics-donut reveal-card" style={{ '--i': 1 }} aria-labelledby="analytics-donut-title">
          <h2 id="analytics-donut-title" className="panel-title">Структура расходов</h2>
          <p className="panel-sub">{monthTitle}</p>
          <div className="donut-wrap analytics-donut__chart">
            <DonutChart segments={visibleCats} size={donutSize} label={`Структура расходов за ${monthName}: ${visibleCountLabel(visibleCats.length)}`} />
            <div className="donut-center"><strong>{formatMoney(stats.expense)}</strong><span>расходы за месяц</span></div>
          </div>
          <ul className="analytics-legend">
            {stats.categories.map(c => (
              <li key={c.id}>
                <i className="legend-dot" style={{ background: c.color }} />
                <span>{c.label} · {c.pct}%</span>
                <strong>{formatMoney(c.amount)}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel analytics-line reveal-card" style={{ '--i': 2 }} aria-labelledby="analytics-line-title">
          <div className="analytics-line__head">
            <div><h2 id="analytics-line-title" className="panel-title">{isMobile ? 'Доходы и расходы' : 'Динамика за 6 месяцев'}</h2><p className="panel-sub">{isMobile ? 'за 6 месяцев, тыс. ₽' : 'Доходы и расходы, тыс. ₽'}</p></div>
            <div className="chart-legend"><span><i style={{ background: 'var(--accent)' }} />Доходы</span><span><i style={{ background: 'var(--cyan)' }} />Расходы</span></div>
          </div>
          <LineChart width={chartWidth} height={chartHeight} labels={labels} income={incomeSeries} expense={expenseSeries} yMax={yMax} ticks={ticks} labelSize={chartLabel} />
          <div className="analytics-insight">
            <Icon name="target" size={20} stroke={1.9} />
            <div>
              <strong>{!stats.income && !stats.expense ? `За ${monthTitle} данных нет` : isMaxIncome ? `Доходы достигли максимума за шесть месяцев начиная с ${history[0].label}` : 'Доходы и расходы под контролем'}</strong>
              <span>{formatMoney(stats.income)} в {monthIn}{growing ? ' · доходы растут три месяца подряд' : ''}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function visibleCountLabel(count) { return count > 0 ? `категорий: ${count}` : 'расходов нет'; }

export default function AnalyticsPage() {
  return <PageGate variant="analytics"><AnalyticsContent /></PageGate>;
}

