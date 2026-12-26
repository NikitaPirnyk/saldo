import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext.jsx';
import Icon from './Icon.jsx';
import { IconBadge } from './ui.jsx';

export function RouteSkeleton({ variant = 'overview' }) {
  if (variant === 'list') {
    return (
      <div className="page skeleton-page" aria-busy="true" aria-label="Загрузка списка">
        <div className="sk-block sk-title" /><div className="sk-block sk-subtitle" />
        <div className="sk-toolbar"><div className="sk-block sk-search" /><div className="sk-block sk-chip" /><div className="sk-block sk-chip" /></div>
        <div className="sk-card-list">{[0, 1, 2].map(g => <div key={g} className="sk-ops-card" style={{ '--i': g }}>{[0, 1, 2].map(r => <div key={r} className="sk-op-row"><span className="sk-avatar" /><span><i className="sk-line sk-w-40" /><i className="sk-line sk-w-25" /></span><b className="sk-line sk-w-15" /></div>)}</div>)}</div>
      </div>
    );
  }
  if (variant === 'form') {
    return (
      <div className="page skeleton-page" aria-busy="true" aria-label="Загрузка формы">
        <div className="sk-block sk-title" /><div className="sk-block sk-subtitle" />
        <div className="sk-form-grid">
          <div className="sk-form-card"><span className="sk-toggle" /><div className="sk-amount" /><div className="sk-tiles">{[0, 1, 2, 3, 4, 5].map(i => <span key={i} />)}</div><div className="sk-block sk-date" /><div className="sk-block sk-textarea" /><div className="sk-block sk-button" /></div>
          <div className="sk-aside"><div className="sk-preview" /><div className="sk-block sk-next" /></div>
        </div>
      </div>
    );
  }
  if (variant === 'detail') {
    return (
      <div className="page skeleton-page" aria-busy="true" aria-label="Загрузка операции">
        <div className="sk-block sk-title" /><div className="sk-block sk-subtitle" />
        <div className="sk-detail-grid">
          <div className="sk-receipt"><span className="sk-avatar sk-avatar--lg" /><i className="sk-line sk-w-30 sk-center" /><i className="sk-line sk-w-50 sk-center sk-h-lg" /><i className="sk-line sk-w-40 sk-center" />{[0, 1, 2, 3, 4, 5].map(i => <div key={i} className="sk-receipt-row"><i className="sk-line sk-w-20" /><i className="sk-line sk-w-30" /></div>)}<div className="sk-receipt-actions"><span /><span /></div></div>
          <div className="sk-aside"><div className="sk-block sk-cat-card" /><div className="sk-block sk-facts" /></div>
        </div>
      </div>
    );
  }
  if (variant === 'analytics') {
    return (
      <div className="page skeleton-page" aria-busy="true" aria-label="Загрузка аналитики">
        <div className="sk-block sk-title" /><div className="sk-block sk-subtitle" />
        <div className="sk-analytics-summary">{[0, 1, 2].map(i => <div key={i}><i className="sk-line sk-w-25" /><i className="sk-line sk-w-40 sk-h-lg" /></div>)}</div>
        <div className="sk-analytics-grid">
          <div className="sk-donut-card"><i className="sk-line sk-w-40" /><div className="sk-donut-ring" /><div className="sk-legend">{[0, 1, 2, 3, 4, 5].map(i => <span key={i}><i className="sk-line sk-w-70" /><i className="sk-line sk-w-15" /></span>)}</div></div>
          <div className="sk-line-card"><i className="sk-line sk-w-40" /><div className="sk-lineplot">{Array.from({ length: 5 }, (_, i) => <span key={i} style={{ bottom: `${18 + i * 12}%` }} />)}<div className="sk-lineplot__line" /></div></div>
        </div>
      </div>
    );
  }
  if (variant === 'categories') {
    return (
      <div className="page skeleton-page" aria-busy="true" aria-label="Загрузка категорий">
        <div className="sk-block sk-title" /><div className="sk-block sk-subtitle" />
        <div className="sk-categories">{[0, 1, 2, 3, 4, 5].map(i => <div key={i} className="sk-cat-card"><div className="sk-cat-top"><span className="sk-avatar sk-avatar--md" /><span><i className="sk-line sk-w-40" /><i className="sk-line sk-w-25" /></span></div><i className="sk-line sk-w-50 sk-h-lg" /><i className="sk-line sk-w-70" /></div>)}</div>
      </div>
    );
  }
  return (
    <div className="page skeleton-page" aria-busy="true" aria-label="Загрузка обзора">
      <div className="sk-block sk-title" /><div className="sk-block sk-subtitle" />
      <div className="sk-overview-grid">
        <div className="sk-overview-main">
          <div className="sk-hero"><i className="sk-line sk-w-30"/><i className="sk-line sk-w-45 sk-h-2xl"/><i className="sk-line sk-w-55 sk-h-md"/><div className="sk-hero-actions">{[0, 1, 2, 3].map(i => <span key={i} />)}</div></div>
          <div className="sk-panel"><i className="sk-line sk-w-40 sk-h-md" />{[0, 1, 2, 3, 4].map(r => <div key={r} className="sk-op-row"><span className="sk-avatar" /><span><i className="sk-line sk-w-35" /><i className="sk-line sk-w-25" /></span><b className="sk-line sk-w-15" /></div>)}</div>
        </div>
        <div className="sk-overview-aside">
          <div className="sk-panel sk-panel--donut"><i className="sk-line sk-w-55" /><div className="sk-donut-ring sk-donut-ring--sm" /><div className="sk-legend">{[0, 1, 2, 3, 4, 5].map(i => <span key={i}><i className="sk-line sk-w-70" /><i className="sk-line sk-w-20" /></span>)}</div></div>
          <div className="sk-panel sk-panel--summary"><i className="sk-line sk-w-40" /><i className="sk-line sk-w-50 sk-h-2xl" /><i className="sk-line sk-w-70" /><i className="sk-line sk-w-100 sk-h-xs" /><i className="sk-line sk-w-70" /><i className="sk-line sk-w-85 sk-h-md" /></div>
        </div>
      </div>
    </div>
  );
}

export function LoadingState() {
  return <RootLoadingState />;
}

export function RootLoadingState() {
  const { status } = useFinance();
  if (status !== 'loading') return null;
  return (
    <div className="skeleton-overlay" aria-live="polite">
      <RouteSkeleton variant="overview" />
    </div>
  );
}

export function PageGate({ children, variant = 'overview' }) {
  const { status, error, retry } = useFinance();
  if (status === 'loading') return <RouteSkeleton variant={variant} />;
  if (status === 'error') return <ErrorState message={error} onRetry={retry} />;
  return children;
}

export function ErrorState({ message, onRetry }) {
  return (
    <section className="state-page" aria-labelledby="load-error-title">
      <div className="state-card state-card--error">
        <IconBadge icon="alert" color="var(--danger)" bg="var(--danger-soft)" size={88} iconSize={36} />
        <h1 id="load-error-title">Не удалось загрузить данные</h1>
        <p>Проверьте соединение и попробуйте ещё раз. Ваши операции останутся в этом браузере.</p>
        {message ? <p className="state-details">{message}</p> : null}
        <button type="button" className="btn btn-primary state-action" onClick={onRetry}>
          <Icon name="refresh" size={18} /> Повторить
        </button>
        <p className="state-hint">Если ошибка осталась, проверьте настройки приватности браузера.</p>
      </div>
    </section>
  );
}

export function EmptyOperationsState({ onDemo, busyDemo = false }) {
  return (
    <section className="state-card state-card--empty" aria-labelledby="empty-title">
      <IconBadge icon="wallet" color="var(--accent)" bg="var(--accent-soft)" size={88} iconSize={36} />
      <h2 id="empty-title">Пока нет операций</h2>
      <p>Добавьте первый расход или доход - «Сальдо» рассчитает баланс и покажет, куда уходят деньги.</p>
      <Link to="/operations/new" className="btn btn-primary empty-primary">
        <Icon name="plus" size={18} stroke={2} /> Добавить операцию
      </Link>
      <button type="button" className="text-link" onClick={onDemo} disabled={busyDemo}>
        {busyDemo ? 'Загружаем…' : 'Заполнить демо-данными'}
      </button>
      <p className="empty-lock"><Icon name="lock" size={15} /> Данные останутся в этом браузере</p>
    </section>
  );
}

export function NoResultsState({ onReset, resetMonth, month, description }) {
  return (
    <div className="no-results" role="status">
      <IconBadge icon="search" color="var(--ink-2)" bg="var(--accent-soft)" size={56} iconSize={24} />
      <h2>Ничего не найдено</h2>
      {description ? <p>{description}</p> : null}
      <div className="no-results__actions">
        {onReset ? <button type="button" className="btn btn-secondary" onClick={onReset}>Сбросить фильтры</button> : null}
        {resetMonth ? <button type="button" className="btn btn-secondary" onClick={resetMonth}>Текущий месяц</button> : null}
      </div>
    </div>
  );
}
