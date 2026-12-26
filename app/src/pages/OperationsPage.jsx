import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext.jsx';
import { PageGate, EmptyOperationsState, NoResultsState } from '../components/StateViews.jsx';
import { PageHeader, MonthPicker, MonthFilter, IconBadge, formatMonth } from '../components/ui.jsx';
import { DEFAULT_MONTH } from '../data/seed.js';
import { filterOperations, groupByDate, formatShortDate, formatSigned, signedAmount } from '../lib/finance.js';
import Icon from '../components/Icon.jsx';
import { getCategory } from '../data/categories.js';

const TYPE_CHIPS = [
  { id: 'all', label: 'Все' },
  { id: 'expense', label: 'Расходы' },
  { id: 'income', label: 'Доходы' }
];

function JournalRow({ op, categories }) {
  const cat = getCategory(op.category, op.type, categories);
  return (
    <Link to={`/operations/${op.id}`} className="journal-row">
      <span className="journal-op">
        <IconBadge icon={cat.icon} color={cat.ink} bg={cat.soft} size={36} iconSize={18} />
        <span className="journal-copy"><span className="op-title">{op.title}</span><span className="op-sub">{op.note || 'Без комментария'}</span></span>
      </span>
      <span className="journal-cat"><i style={{ background: cat.color }} />{cat.label}</span>
      <span className="journal-date">{formatShortDate(op)}</span>
      <span className={'journal-amount' + (op.type === 'income' ? ' is-income' : '')}>{formatSigned(signedAmount(op))}</span>
    </Link>
  );
}

function OperationsContent() {
  const { transactions, categories, month, setMonth, loadDemoData, showToast } = useFinance();
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [category, setCategory] = useState('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);
  const [busyDemo, setBusyDemo] = useState(false);

  useEffect(() => { setVisibleCount(9); }, [query, type, category, month]);

  const filtered = useMemo(() => filterOperations(transactions, { query, type, category, month, categories }), [transactions, query, type, category, month, categories]);
  const visibleOps = filtered.slice(0, visibleCount);
  const groups = useMemo(() => groupByDate(visibleOps), [visibleOps]);
  const monthTitle = formatMonth(month, { fullYear: true });

  function resetFilters() {
    setQuery('');
    setType('all');
    setCategory('all');
  }

  function resetMonthFilter() {
    setMonth(DEFAULT_MONTH);
    resetFilters();
  }
  async function handleDemo() {
    setBusyDemo(true);
    try { await loadDemoData(); } catch (error) { showToast(error?.message || 'Не удалось загрузить демо-данные', 'error'); } finally { setBusyDemo(false); }
  }

  const header = (
    <PageHeader
      className="page-head--operations"
      title="Операции"
      subtitle={`Все доходы и расходы за ${formatMonth(month, { fullYear: true })}`}
      right={<MonthPicker className="operations-head__period" label="Период страницы" />}
    />
  );

  if (transactions.length === 0) {
    return (
      <div className="page operations-page is-empty">
        {header}
        <EmptyOperationsState onDemo={handleDemo} busyDemo={busyDemo} />
      </div>
    );
  }

  return (
    <div className="page operations-page">
      {header}
      <section className="journal-panel" aria-label="Журнал операций">
        <div className="journal-toolbar">
          <label className="search-field">
            <Icon name="search" size={18} />
            <span className="sr-only">Поиск по операциям</span>
            <input type="search" placeholder="Поиск по операциям" value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          <div className="type-chips" role="group" aria-label="Тип операций">
            {TYPE_CHIPS.map(c => <button key={c.id} type="button" className={'chip' + (type === c.id ? ' is-active' : '')} aria-pressed={type === c.id} onClick={() => setType(c.id)}>{c.label}</button>)}
          </div>
          <button type="button" className={'filter-button' + (filterOpen ? ' is-active' : '')} aria-label="Фильтры" aria-expanded={filterOpen} aria-controls="category-filter" onClick={() => setFilterOpen(v => !v)}>
            <Icon name="filter" size={20} /><span>Фильтры</span>
          </button>
          <MonthFilter className="journal-period__button" transactions={transactions} />
        </div>
        {filterOpen ? (
          <div className="category-filter" id="category-filter" role="group" aria-label="Фильтр по категориям">
            <button type="button" className={'chip' + (category === 'all' ? ' is-active' : '')} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>Все категории</button>
            {categories.map(c => <button key={c.id} type="button" className={'chip' + (category === c.id ? ' is-active' : '')} aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>{c.label}</button>)}
          </div>
        ) : null}
        <div className="journal-head" aria-hidden="true"><span>Операция</span><span>Категория</span><span>Дата</span><span>Сумма</span></div>
        <p className="sr-only" aria-live="polite">Найдено операций: {filtered.length}</p>
        {filtered.length === 0 ? (
          <NoResultsState onReset={month === DEFAULT_MONTH || query.trim() || type !== 'all' || category !== 'all' ? resetFilters : undefined} resetMonth={month === DEFAULT_MONTH ? undefined : resetMonthFilter} description={query.trim() ? 'Попробуйте изменить запрос или сбросить фильтры.' : `За ${monthTitle} операций нет. Попробуйте изменить месяц или сбросить фильтры.`} />
        ) : (          <div className="journal-body">
            {groups.map(group => (
              <section key={group.date} className="date-group" aria-label={group.heading}>
                <h2 className="date-group__title">{group.heading}</h2>
                {group.items.map(op => <JournalRow key={op.id} op={op} categories={categories} />)}
              </section>
            ))}
          </div>
        )}
        {filtered.length > 0 ? (
          <div className="journal-foot">
            <span>Показано {visibleOps.length} из {filtered.length} операций</span>
            {visibleOps.length < filtered.length ? <button type="button" className="text-link" onClick={() => setVisibleCount(v => v + 9)}>Показать ещё</button> : null}
          </div>
        ) : null}
      </section>
    </div>
  );
}

export default function OperationsPage() {
  return <PageGate variant="list"><OperationsContent /></PageGate>;
}
