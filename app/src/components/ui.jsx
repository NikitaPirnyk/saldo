import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { DEFAULT_MONTH, TODAY_ISO } from '../data/seed.js';
import { useFinance } from '../context/FinanceContext.jsx';

const MONTHS_NOM = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

export function formatMonth(month, { fullYear = false } = {}) {
  const [year, number] = month.split('-').map(Number);
  return `${MONTHS_NOM[number - 1]}${fullYear ? ' ' + year : ''}`;
}

const currentMonth = () => TODAY_ISO.slice(0, 7);
const monthOptions = months => [...new Set([DEFAULT_MONTH, ...months])].sort().reverse();

export function PeriodChip({ className = '', ...props }) {
  return <MonthPicker className={className} {...props} />;
}

function PeriodPicker({ className = '', options = [DEFAULT_MONTH], value = DEFAULT_MONTH, onChange = () => {}, label = 'Выбор месяца' }) {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(() => value.slice(0, 4));
  const rootRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = event => { if (!rootRef.current?.contains(event.target)) setOpen(false); };
    const onKeyDown = event => { if (event.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); } };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('pointerdown', onPointerDown, true); document.removeEventListener('keydown', onKeyDown); };
  }, [open]);

  function toggle() { setYear(value.slice(0, 4)); setOpen(prev => !prev); }
  function select(month) { if (month !== value) onChange(month); setOpen(false); triggerRef.current?.focus(); }
  const todayMonth = currentMonth();

  return (
    <div className={'period-picker ' + className} ref={rootRef}>
      <button type="button" ref={triggerRef} className={'period-chip period-chip--trigger' + (open ? ' is-open' : '') + (value !== options[0] ? ' is-filtered' : '')} aria-label={`${label}: ${formatMonth(value, { fullYear: true })}`} aria-haspopup="dialog" aria-expanded={open} onClick={toggle}>
        <Icon name="calendar" size={18} className="period-chip__calendar" />
        <span>{formatMonth(value, { fullYear: true })}</span>
        <Icon name="chevron-down" size={16} />
      </button>
      {open ? (
        <div className="period-popover" role="dialog" aria-label={label}>
          <div className="calendar-head">
            <button type="button" className="calendar-nav" aria-label="Предыдущий год" onClick={() => setYear(y => String(Number(y) - 1))}><Icon name="arrow-left" size={17} /></button>
            <span className="period-popover__title" aria-live="polite">{year}</span>
            <button type="button" className="calendar-nav" aria-label="Следующий год" onClick={() => setYear(y => String(Number(y) + 1))}><Icon name="arrow-right" size={17} /></button>
          </div>
          <div className="period-grid" role="group" aria-label={`Месяцы, ${year}`}>
            {MONTHS_NOM.map((name, index) => {
              const key = `${year}-${String(index + 1).padStart(2, '0')}`;
              return (
                <button key={key} type="button" className={'period-option' + (key === value ? ' is-selected' : '') + (key === todayMonth ? ' is-current' : '')} aria-pressed={key === value} aria-label={`${name} ${year}`} data-month={key} onClick={() => select(key)}>
                  {name}
                </button>
              );
            })}
          </div>
          <div className="calendar-foot">
            <button type="button" className="calendar-foot__today" onClick={() => select(todayMonth)}>Текущий месяц</button>
            <button type="button" className="calendar-foot__close" onClick={() => { setOpen(false); triggerRef.current?.focus(); }}>Закрыть</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function MonthPicker({ className = '', options, value, onChange, label = 'Выбор месяца' }) {
  const { month, setMonth } = useFinance();
  const months = options || monthOptions([month]);
  return <PeriodPicker className={className} options={months} value={options ? value : month} onChange={options ? onChange : setMonth} label={label} />;
}

export function MonthFilter({ transactions, className = '' }) {
  const months = transactions.map(op => String(op.date).slice(0, 7));
  const { month, setMonth } = useFinance();
  return <MonthPicker className={className} options={monthOptions(months)} value={month} onChange={setMonth} label="Фильтр операций по месяцу" />;
}

export function Avatar({ size = 36, initials = 'А', className = '' }) {
  return (
    <span
      className={'avatar ' + className}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
      aria-hidden="true"
    >{initials}</span>
  );
}

export function IconBadge({ icon, color, bg, size = 34, iconSize, className = '' }) {
  return (
    <span className={'icon-badge ' + className} style={{ width: size, height: size, background: bg, color }} aria-hidden="true">
      <Icon name={icon} size={iconSize || Math.round(size * 0.51)} />
    </span>
  );
}

export function PageHeader({ title, subtitle, right, className = '' }) {
  return (
    <header className={'page-head ' + className}>
      <div className="page-head__copy">
        <h1 className="page-title">{title}</h1>
        {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
      </div>
      {right ? <div className="page-head__right">{right}</div> : null}
    </header>
  );
}

export function BackButton({ to = '/operations', label = 'Назад' }) {
  return (
    <Link to={to} className="back-button" aria-label={label}>
      <Icon name="arrow-left" size={20} />
    </Link>
  );
}

export function Spinner({ className = '' }) {
  return <span className={'spinner ' + className} aria-hidden="true" />;
}

export function Toast({ toast, onDismiss }) {
  if (!toast) return null;
  return (
    <div className={'toast toast--' + (toast.tone || 'success')} role="status" aria-live="polite">
      <span className="toast__icon">
        <Icon name={toast.tone === 'error' ? 'alert' : 'check'} size={18} />
      </span>
      <span>{toast.message}</span>
      <button type="button" className="toast__close" aria-label="Скрыть уведомление" onClick={onDismiss}>
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}

export function ConfirmDialog({ open, title, description, confirmLabel = 'Удалить', onConfirm, onCancel, busy = false }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const onKeyDown = event => { if (event.key === 'Escape' && !busy) { event.preventDefault(); onCancel(); } };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, [open, busy, onCancel]);

  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !busy) onCancel(); }}>
      <div className="modal" role="alertdialog" aria-modal="true" aria-labelledby="confirm-dialog-title" aria-describedby="confirm-dialog-text" tabIndex={-1} ref={dialogRef}>
        <span className="modal__icon"><Icon name="trash" size={26} /></span>
        <h2 id="confirm-dialog-title">{title}</h2>
        <p id="confirm-dialog-text">{description}</p>
        <div className="modal__actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={busy}>Отмена</button>
          <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={busy} aria-busy={busy}>
            {busy ? <Spinner /> : <Icon name="trash" size={18} />}
            {busy ? 'Удаляем…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
