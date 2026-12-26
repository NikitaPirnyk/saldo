import { useEffect, useRef, useState } from 'react';
import { CATEGORY_ICON_NAMES, CATEGORY_ICON_LABELS, CATEGORY_PALETTE, paletteFor } from '../data/categories.js';
import { useFinance } from '../context/FinanceContext.jsx';
import Icon from './Icon.jsx';
import { IconBadge, Spinner } from './ui.jsx';

export default function CategoryModal({ open, onClose, onCreated }) {
  const { categories, addCategory } = useFinance();
  const [form, setForm] = useState({ label: '', icon: 'star', paletteId: CATEGORY_PALETTE[0].id });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [busy, setBusy] = useState(false);
  const dialogRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    setForm({ label: '', icon: 'star', paletteId: CATEGORY_PALETTE[0].id });
    setErrors({});
    setSubmitError(null);
    setBusy(false);
    const previous = document.activeElement;
    const priorOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = event => { if (event.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKeyDown);
    requestAnimationFrame(() => nameRef.current?.focus());
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = priorOverflow; previous?.focus?.(); };
  }, [open, onClose]);

  if (!open) return null;

  const color = paletteFor(form.paletteId);
  const setField = (name, value) => { setForm(prev => ({ ...prev, [name]: value })); setErrors(prev => { if (!prev[name]) return prev; const next = { ...prev }; delete next[name]; return next; }); };

  async function handleSubmit(event) {
    event.preventDefault();
    const label = form.label.trim();
    const nextErrors = {};
    if (!label) nextErrors.label = 'Введите название категории';
    else if (label.length > 24) nextErrors.label = 'Не больше 24 символов';
    else if (categories.some(c => c.label.toLowerCase() === label.toLowerCase())) nextErrors.label = 'Такая категория уже есть';
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return; }
    setBusy(true);
    setSubmitError(null);
    try {
      const category = await addCategory({ label, icon: form.icon, paletteId: form.paletteId });
      onCreated?.(category);
      onClose?.();
    } catch (error) {
      setSubmitError(error?.message || 'Не удалось создать категорию. Попробуйте ещё раз.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !busy) onClose?.(); }}>
      <div className="category-modal" role="dialog" aria-modal="true" aria-labelledby="category-modal-title" tabIndex={-1} ref={dialogRef}>
        <div className="category-modal__head">
          <div><h2 id="category-modal-title">Новая категория</h2><p>Название, иконка и цвет - всё в одном месте.</p></div>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Закрыть" disabled={busy}><Icon name="close" size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} noValidate className="category-form">
          <div className="category-preview" aria-hidden="true">
            <IconBadge icon={form.icon} color={color.ink} bg={color.soft} size={48} iconSize={24} />
            <div><strong>{form.label.trim() || 'Новая категория'}</strong><span>Предпросмотр категории</span></div>
          </div>
          <label className="field-label" htmlFor="category-name">Название</label>
          <input id="category-name" ref={nameRef} className={'text-input' + (errors.label ? ' has-error' : '')} type="text" value={form.label} maxLength={24} placeholder="Например, Путешествия" onChange={event => setField('label', event.target.value)} aria-invalid={Boolean(errors.label)} aria-describedby={errors.label ? 'category-name-error' : undefined} />
          {errors.label ? <p id="category-name-error" className="field-error"><Icon name="alert" size={16} />{errors.label}</p> : null}

          <fieldset className="icon-picker-fieldset">
            <legend>Иконка <span>{CATEGORY_ICON_LABELS[form.icon]}</span></legend>
            <div className="icon-picker" role="group" aria-label="Выберите иконку категории">
              {CATEGORY_ICON_NAMES.map(icon => (
                <button key={icon} type="button" className={'icon-choice' + (form.icon === icon ? ' is-selected' : '')} aria-label={'Иконка: ' + CATEGORY_ICON_LABELS[icon]} aria-pressed={form.icon === icon} title={CATEGORY_ICON_LABELS[icon]} onClick={() => setField('icon', icon)}><Icon name={icon} size={20} /></button>
              ))}
            </div>
          </fieldset>

          <fieldset className="palette-fieldset">
            <legend>Цвет</legend>
            <div className="palette-picker" role="group" aria-label="Выберите цвет категории">
              {CATEGORY_PALETTE.map(p => (
                <button key={p.id} type="button" className={'color-choice' + (form.paletteId === p.id ? ' is-selected' : '')} style={{ background: p.color }} aria-label={'Цвет: ' + p.label} aria-pressed={form.paletteId === p.id} onClick={() => setField('paletteId', p.id)}>{form.paletteId === p.id ? <Icon name="check" size={16} stroke={2.7} /> : null}</button>
              ))}
            </div>
          </fieldset>

          {submitError ? <div className="form-alert" role="alert"><Icon name="alert" size={18} /><span>{submitError}</span></div> : null}
          <div className="category-modal__actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={busy}>Отмена</button>
            <button type="submit" className="btn btn-primary" disabled={busy} aria-busy={busy}>{busy ? <Spinner /> : <Icon name="plus" size={18} />}{busy ? 'Создаём…' : 'Создать категорию'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
