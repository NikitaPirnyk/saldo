import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext.jsx';
import { PageGate } from '../components/StateViews.jsx';
import { PageHeader, PeriodChip, IconBadge, BackButton, Spinner } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import CategoryModal from '../components/CategoryModal.jsx';
import DateTimeFields from '../components/DateTimeFields.jsx';
import { getCategory } from '../data/categories.js';
import { validateOperation, todayInputValue, timeInputValue, formatDateLong, formatSigned, formatMoney, parseLocalDate } from '../lib/finance.js';
import { TODAY_ISO } from '../data/seed.js';

function initialForm(existing, queryType) {
  if (existing) {
    return {
      type: existing.type,
      amount: String(existing.amount),
      category: existing.category === 'income' ? '' : existing.category,
      date: existing.date,
      time: existing.time,
      note: existing.note || ''
    };
  }
  return { type: queryType === 'income' ? 'income' : 'expense', amount: '', category: '', date: TODAY_ISO, time: timeInputValue(), note: '' };
}

function OperationFormContent() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { transactions, categories, addOperation, editOperation, showToast } = useFinance();
  const existing = useMemo(() => isEdit ? transactions.find(op => op.id === id) : null, [isEdit, id, transactions]);
  const [form, setForm] = useState(() => initialForm(existing, searchParams.get('type')));
  const [dateTime, setDateTime] = useState({ date: form.date, time: form.time });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const closeCategoryModal = useCallback(() => setCategoryModalOpen(false), []);

  useEffect(() => {
    const initial = initialForm(existing, searchParams.get('type'));
    setForm(initial);
    setDateTime(initial);
    setErrors({});
    setSubmitError(null);
  }, [id]);

  function changeDateTime(nextDate, nextTime) {
    setDateTime({ date: nextDate, time: nextTime });
    setField('date', nextDate);
    setField('time', nextTime);
  }

  if (isEdit && !existing) {
    return (
      <div className="page form-missing-page">
        <div className="state-card">
          <IconBadge icon="receipt" color="var(--ink-2)" bg="var(--accent-soft)" size={72} iconSize={30} />
          <h1>Операция не найдена</h1>
          <p>Возможно, её уже удалили.</p>
          <Link to="/operations" className="btn btn-primary">К операциям</Link>
        </div>
      </div>
    );
  }

  const cancelTo = isEdit ? `/operations/${id}` : '/operations';
  const category = form.category ? getCategory(form.category, 'expense', categories) : null;
  const previewAmount = Number(String(form.amount).replace(',', '.')) || 0;
  const previewTitle = isEdit ? existing.title : (form.type === 'income' ? 'Доход' : (category?.label || 'Новая операция'));
  const previewCategory = form.type === 'income' ? getCategory('income', 'income', categories) : category;

  function setField(name, value) {
    setForm(prev => {
      if (name === 'type') {
        const next = { ...prev, type: value };
        if (value === 'income') next.category = '';
        return next;
      }
      return { ...prev, [name]: value };
    });
    setErrors(prev => { if (!prev[name]) return prev; const next = { ...prev }; delete next[name]; return next; });
    setSubmitError(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateOperation(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const first = ['amount', 'category', 'date', 'time', 'note'].find(k => nextErrors[k]);
      if (first === 'amount') document.getElementById('amount')?.focus();
      return;
    }
    setBusy(true);
    setSubmitError(null);
    try {
      const payload = {
        type: form.type,
        amount: Math.round(Number(String(form.amount).replace(',', '.'))), 
        category: form.type === 'income' ? 'income' : form.category,
        date: form.date,
        time: form.time,
        note: form.note.trim(),
        title: isEdit ? existing.title : (form.type === 'income' ? 'Доход' : getCategory(form.category, 'expense', categories).label)
      };
      const saved = isEdit ? await editOperation(id, payload) : await addOperation(payload);
      navigate(`/operations/${saved.id}`, { replace: true });
    } catch (error) {
      setSubmitError(error?.message || 'Не удалось сохранить операцию. Попробуйте ещё раз.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page operation-form-page">
      <div className="mobile-form-top">
        <BackButton to={cancelTo} />
        <Link to={cancelTo} className="cancel-link">Отмена</Link>
      </div>
      <PageHeader className="page-head--form" title={isEdit ? 'Редактировать операцию' : 'Новая операция'} subtitle="Заполните сумму, категорию и дату. Остальное - по желанию." right={<PeriodChip label="Период операции" />} />
      <div className="form-layout">
        <form className="panel form-card reveal-card" style={{ '--i': 0 }} onSubmit={handleSubmit} noValidate aria-label={isEdit ? 'Форма редактирования операции' : 'Форма новой операции'}>
          <div className="segmented" role="group" aria-label="Тип операции">
            <button type="button" className={'segment' + (form.type === 'expense' ? ' is-active' : '')} aria-pressed={form.type === 'expense'} onClick={() => setField('type', 'expense')}>Расход</button>
            <button type="button" className={'segment' + (form.type === 'income' ? ' is-active' : '')} aria-pressed={form.type === 'income'} onClick={() => setField('type', 'income')}>Доход</button>
          </div>

          <div className={'amount-field' + (errors.amount ? ' has-error' : '')}>
            <label htmlFor="amount">Сумма</label>
            <div className="amount-input-row">
              <input id="amount" name="amount" type="number" inputMode="decimal" min="0" step="1" placeholder="0" value={form.amount} onChange={event => setField('amount', event.target.value)} aria-invalid={Boolean(errors.amount)} aria-describedby={errors.amount ? 'amount-error' : undefined} autoFocus={!isEdit} />
              <span className="amount-suffix" aria-hidden="true">₽</span>
            </div>
          </div>
          {errors.amount ? <p id="amount-error" className="field-error"><Icon name="alert" size={16} />{errors.amount}</p> : null}

          {form.type === 'expense' ? (
            <fieldset className="category-fieldset">
              <legend>Категория</legend>
              <div className="category-grid">
                {categories.map(c => (
                  <button key={c.id} type="button" className={'category-tile' + (form.category === c.id ? ' is-selected' : '')} aria-pressed={form.category === c.id} onClick={() => setField('category', c.id)}>
                    <IconBadge icon={c.icon} color={c.ink} bg={c.soft} size={28} iconSize={16} />
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
              {errors.category ? <p className="field-error"><Icon name="alert" size={16} />{errors.category}</p> : null}
              <div className="category-fieldset__foot"><Link to="/categories" className="text-link">Все категории</Link><button type="button" className="text-link category-create-link" onClick={() => setCategoryModalOpen(true)}><Icon name="plus" size={15} />Новая категория</button></div>
            </fieldset>
          ) : (
            <div className="income-note"><Icon name="info" size={18} /><span>Доход не относится к категориям расходов.</span></div>
          )}

          <div className="date-time-label">Дата и время</div>
          <DateTimeFields date={dateTime.date} time={dateTime.time} onDateChange={value => changeDateTime(value, dateTime.time)} onTimeChange={value => changeDateTime(dateTime.date, value)} invalid={Boolean(errors.date || errors.time)} placement="top" />
          {errors.date || errors.time ? <p className="field-error"><Icon name="alert" size={16} />{errors.date || errors.time}</p> : null}

          <div className="comment-label-row"><label htmlFor="note">Комментарий</label><span className="field-hint field-hint--desktop">До 80 символов</span><span className="field-hint field-hint--mobile">необязательно</span></div>
          <div className="textarea-wrap">
            <textarea id="note" name="note" rows="3" maxLength={80} placeholder="Например, продукты на неделю" value={form.note} onChange={event => setField('note', event.target.value)} aria-invalid={Boolean(errors.note)} aria-describedby="note-count" />
            <span id="note-count" className="char-count">{form.note.length} / 80</span>
          </div>
          {errors.note ? <p className="field-error"><Icon name="alert" size={16} />{errors.note}</p> : null}

          {submitError ? <div className="form-alert" role="alert"><Icon name="alert" size={18} /><span>{submitError}</span></div> : null}

          <div className="form-actions">
            <Link to={cancelTo} className="btn btn-secondary form-cancel">Отмена</Link>
            <button type="submit" className="btn btn-primary form-save" disabled={busy} aria-busy={busy}>
              {busy ? <Spinner /> : null}{busy ? 'Сохраняем…' : 'Сохранить операцию'}
            </button>
          </div>
          <p className="form-privacy"><Icon name="lock" size={15} /> Данные сохранятся только в этом браузере</p>
        </form>

        <aside className="form-aside" aria-label="Предпросмотр и подсказки">
          <section className="panel preview-panel">
            <h2 className="panel-title">Предпросмотр</h2>
            <div className="preview-card">
              <IconBadge icon={previewCategory?.icon || 'wallet'} color={previewCategory?.ink || 'var(--accent)'} bg={previewCategory?.soft || 'var(--accent-soft)'} size={48} iconSize={23} />
              <strong>{previewTitle}</strong>
              <span className="preview-amount">{previewAmount > 0 ? formatSigned(form.type === 'income' ? previewAmount : -previewAmount) : '0 ₽'}</span>
              <span className="preview-date">{dateTime.date ? formatDateLong(dateTime.date) : 'Дата не выбрана'}{dateTime.time ? ', ' + dateTime.time : ''}</span>
            </div>
            <p className="preview-hint">Так операция появится в списке.</p>
          </section>
          <section className="panel next-panel">
            <h2 className="panel-title">Что дальше</h2>
            <ol className="next-steps">
              <li><span>1</span><p>Операция появится в ленте и аналитике</p></li>
              <li><span>2</span><p>Баланс пересчитается автоматически</p></li>
              <li><span>3</span><p>Данные сохранятся в этом браузере</p></li>
            </ol>
            <p className="next-note">Сумма, категория и дата обязательны. Комментарий - до 80 символов.</p>
          </section>
        </aside>
      </div>
      <CategoryModal open={categoryModalOpen} onClose={closeCategoryModal} onCreated={category => setField('category', category.id)} />
    </div>
  );
}

export default function OperationFormPage() {
  return <PageGate variant="form"><OperationFormContent /></PageGate>;
}
