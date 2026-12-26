import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { formatDateLong, parseLocalDate, todayInputValue, timeInputValue } from '../lib/finance.js';

const MONTHS_NOM = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

function toISO(date) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function monthCells(year, month) {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < 42; i += 1) {
    const n = i - offset + 1;
    cells.push(new Date(year, month, n));
  }
  return cells;
}

export function DatePicker({ value, onChange, invalid = false, placement = 'bottom' }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => { const d = value ? parseLocalDate(value) : new Date(); return { year: d.getFullYear(), month: d.getMonth() }; });
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const popoverRef = useRef(null);
  const today = todayInputValue();
  const selected = value || '';
  const cells = useMemo(() => monthCells(view.year, view.month), [view]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = event => { if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false); };
    const onKeyDown = event => { if (event.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); } };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    const frame = requestAnimationFrame(() => {
      const target = popoverRef.current?.querySelector('.calendar-day[aria-pressed="true"]') || popoverRef.current?.querySelector('.calendar-day.is-today') || popoverRef.current?.querySelector('.calendar-day');
      target?.focus();
    });
    return () => { cancelAnimationFrame(frame); document.removeEventListener('pointerdown', onPointerDown, true); document.removeEventListener('keydown', onKeyDown); };
  }, [open]);

  function openPicker() {
    const base = value ? parseLocalDate(value) : new Date();
    setView({ year: base.getFullYear(), month: base.getMonth() });
    setOpen(prev => !prev);
  }
  function selectDate(iso) { onChange(iso); setOpen(false); triggerRef.current?.focus(); }
  function shiftMonth(delta) { setView(prev => { const d = new Date(prev.year, prev.month + delta, 1); return { year: d.getFullYear(), month: d.getMonth() }; }); }

  return (
    <div className="picker-wrap picker-wrap--date" ref={rootRef}>
      <button type="button" id="date-trigger" ref={triggerRef} className={'picker-trigger' + (invalid ? ' has-error' : '')} aria-haspopup="dialog" aria-expanded={open} aria-label={'Дата: ' + (value ? formatDateLong(value) : 'не выбрана')} onClick={openPicker}>
        <Icon name="calendar" size={19} /><span>{value ? formatDateLong(value) : 'Выберите дату'}</span>
      </button>
      {open ? (
        <div className={'calendar-popover calendar-popover--' + placement} id="date-popover" role="dialog" aria-label="Выбор даты" ref={popoverRef}>
          <div className="calendar-head">
            <button type="button" className="calendar-nav" aria-label="Предыдущий месяц" onClick={() => shiftMonth(-1)}><Icon name="arrow-left" size={18} /></button>
            <strong>{MONTHS_NOM[view.month]} {view.year}</strong>
            <button type="button" className="calendar-nav" aria-label="Следующий месяц" onClick={() => shiftMonth(1)}><Icon name="arrow-right" size={18} /></button>
          </div>
          <div className="calendar-weekdays" aria-hidden="true">{WEEKDAYS.map(d => <span key={d}>{d}</span>)}</div>
          <div className="calendar-grid">
            {cells.map(date => {
              const iso = toISO(date);
              const other = date.getMonth() !== view.month;
              const isToday = iso === today;
              const isSelected = iso === selected;
              return (
                <button key={iso} type="button" className={'calendar-day' + (other ? ' is-other' : '') + (isToday ? ' is-today' : '') + (isSelected ? ' is-selected' : '')} aria-pressed={isSelected} aria-label={`${date.getDate()} ${MONTHS_GEN[date.getMonth()]} ${date.getFullYear()}`} data-date={iso} onClick={() => selectDate(iso)}>{date.getDate()}</button>
              );
            })}
          </div>
          <div className="calendar-foot">
            <button type="button" className="calendar-foot__today" onClick={() => selectDate(today)}>Сегодня</button>
            <button type="button" className="calendar-foot__close" onClick={() => { setOpen(false); triggerRef.current?.focus(); }}>Закрыть</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

export function TimePicker({ value, onChange, invalid = false, placement = 'bottom' }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const popoverRef = useRef(null);
  const current = value || '00:00';
  const [hour, minute] = current.split(':').slice(0, 2).map(s => String(Number(s) || 0).padStart(2, '0'));

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = event => { if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false); };
    const onKeyDown = event => { if (event.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); } };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    const frame = requestAnimationFrame(() => {
      const selected = popoverRef.current?.querySelector('.time-option[aria-pressed="true"]');
      selected?.scrollIntoView({ block: 'nearest' });
      selected?.focus();
    });
    return () => { cancelAnimationFrame(frame); document.removeEventListener('pointerdown', onPointerDown, true); document.removeEventListener('keydown', onKeyDown); };
  }, [open]);

  function openTime() { setOpen(prev => !prev); }
  function pickHour(nextHour) { onChange(`${nextHour}:${minute}`); }
  function pickMinute(nextMinute) { onChange(`${hour}:${nextMinute}`); }
  function pickNow() { onChange(timeInputValue()); setOpen(false); triggerRef.current?.focus(); }
  function closeTime() { setOpen(false); triggerRef.current?.focus(); }

  return (
    <div className="picker-wrap picker-wrap--time" ref={rootRef}>
      <button type="button" id="time-trigger" ref={triggerRef} className={'picker-trigger picker-trigger--time' + (invalid ? ' has-error' : '')} aria-haspopup="dialog" aria-expanded={open} aria-label={'Время: ' + current} onClick={openTime}>
        <Icon name="clock" size={19} /><span>{current}</span>
      </button>
      {open ? (
        <div className={'time-popover time-popover--' + placement} role="dialog" aria-label="Выбор времени" ref={popoverRef}>
          <div className="time-popover__head"><span>Время</span><strong>{hour}:{minute}</strong></div>
          <div className="time-columns">
            <div className="time-column"><span>Часы</span><div className="time-scroll" role="group" aria-label="Часы">{HOURS.map(h => <button key={h} type="button" className="time-option" aria-pressed={h === hour} onClick={() => pickHour(h)}>{h}</button>)}</div></div>
            <div className="time-column"><span>Минуты</span><div className="time-scroll" role="group" aria-label="Минуты">{MINUTES.map(m => <button key={m} type="button" className="time-option" aria-pressed={m === minute} onClick={() => pickMinute(m)}>{m}</button>)}</div></div>
          </div>
          <div className="time-foot"><button type="button" className="time-now" onClick={pickNow}><Icon name="clock" size={15} />Сейчас</button><button type="button" className="time-done" onClick={closeTime}>Готово</button></div>
        </div>
      ) : null}
    </div>
  );
}

export default function DateTimeFields({ date, time, onDateChange, onTimeChange, invalid = false, placement = 'bottom' }) {
  return (
    <div className={'datetime-field' + (invalid ? ' has-error' : '')}>
      <DatePicker value={date} onChange={onDateChange} invalid={invalid} placement={placement} />
      <span className="datetime-rule" aria-hidden="true" />
      <TimePicker value={time} onChange={onTimeChange} invalid={invalid} placement={placement} />
    </div>
  );
}
