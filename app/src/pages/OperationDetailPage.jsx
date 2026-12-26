import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext.jsx';
import { PageGate } from '../components/StateViews.jsx';
import { PageHeader, PeriodChip, IconBadge, BackButton, ConfirmDialog, formatMonth } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import { getCategory } from '../data/categories.js';
import { formatDateLong, formatMoney, formatSigned, signedAmount, deriveStats } from '../lib/finance.js';

function DetailContent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { transactions, categories, month: firstMonth, removeOperation, showToast } = useFinance();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const op = transactions.find(item => item.id === id);
  const closeConfirm = useCallback(() => setConfirmOpen(false), []);

  if (!op) {
    return (
      <div className="page detail-page detail-page--missing">
        <div className="state-card">
          <IconBadge icon="receipt" color="var(--ink-2)" bg="var(--accent-soft)" size={72} iconSize={30} />
          <h1>Операция не найдена</h1>
          <p>Возможно, её уже удалили.</p>
          <Link to="/operations" className="btn btn-primary">К операциям</Link>
        </div>
      </div>
    );
  }

  const cat = getCategory(op.category, op.type, categories);
  const isIncome = op.type === 'income';
  const opMonth = op.date.slice(0, 7);
  const opStats = deriveStats(transactions.filter(item => String(item.date).slice(0, 7) === opMonth), categories);
  const catAmount = isIncome ? opStats.income : opStats.categories.find(c => c.id === op.category)?.amount || 0;
  const share = isIncome ? (opStats.income ? Math.round(op.amount / opStats.income * 100) : 0) : (opStats.expense ? Math.round(catAmount / opStats.expense * 100) : 0);
    const rows = [
    ['Статус', 'Проведена'],
    ['Счёт', 'Основной счёт'],
    ['Категория', cat.label],
    ['Дата и время', `${formatDateLong(op.date)}, ${op.time}`],
    ['Комментарий', op.note || 'Без комментария'],
    ['Комиссия', '0 ₽']
  ];

  async function handleDelete() {
    setDeleting(true);
    try {
      await removeOperation(op.id);
      navigate('/operations', { replace: true });
    } catch (error) {
      showToast(error?.message || 'Не удалось удалить операцию', 'error');
      setDeleting(false);
    }
  }

  return (
    <div className="page detail-page">
      <div className="mobile-detail-top"><BackButton to="/operations" /></div>
      <PageHeader className="page-head--detail" title="Детали операции" subtitle="Чек и параметры операции" right={<PeriodChip label="Период операции" />} />
      <div className="detail-layout">
        <article className="panel receipt-panel reveal-card" style={{ '--i': 0 }} aria-label="Чек операции">
          <div className="receipt-hero">
            <IconBadge icon={cat.icon} color={cat.ink} bg={cat.soft} size={64} iconSize={29} />
            <h2>{op.title}</h2>
            <strong className={'receipt-amount' + (isIncome ? ' is-income' : '')}>{formatSigned(signedAmount(op))}</strong>
            <p className="receipt-date">{formatDateLong(op.date)}, {op.time}</p>
          </div>
          <dl className="receipt-rows">
            {rows.map(([label, value], index) => (
              <div key={label} className="receipt-row">
                <dt>{label}</dt>
                {index === 0 ? <dd className="receipt-status"><Icon name="check" size={16} stroke={2.3} />{value}</dd> : <dd>{value}</dd>}
              </div>
            ))}
          </dl>
          <div className="receipt-actions">
            <button type="button" className="btn btn-danger-outline receipt-delete" onClick={() => setConfirmOpen(true)}><Icon name="trash" size={18} />Удалить</button>
            <Link to={`/operations/${op.id}/edit`} className="btn btn-primary receipt-edit"><Icon name="edit" size={18} />Изменить</Link>
          </div>
          <p className="receipt-note">Изменения сохранятся в этом браузере</p>
        </article>

        <aside className="detail-aside" aria-label="Категория и полезное">
          <section className="panel detail-cat">
            <h2 className="panel-title">Категория</h2>
            <div className="detail-cat__head">
              <IconBadge icon={cat.icon} color={cat.ink} bg={cat.soft} size={44} iconSize={22} />
<span>{share}% {isIncome ? 'доходов за' : 'расходов за'} {formatMonth(opMonth, opMonth === firstMonth ? {} : { fullYear: true })}</span>
            </div>
            <div className="detail-cat__amount"><strong>{formatMoney(catAmount)}</strong><span>за месяц</span></div>
            <div className="progress-track" aria-hidden="true"><span style={{ width: `${Math.min(100, share)}%`, background: cat.color }} /></div>
            <Link to="/analytics" className="panel-link">Смотреть аналитику <Icon name="chevron-right" size={16} /></Link>
          </section>
          <section className="panel facts-panel">
            <h2 className="panel-title">Что важно знать</h2>
            <ul className="facts-list">
              <li><i style={{ background: 'var(--accent)' }} />Изменения пересчитают баланс и аналитику.</li>
              <li><i style={{ background: 'var(--danger)' }} />После удаления операцию нельзя вернуть.</li>
              <li><i style={{ background: 'var(--accent)' }} />Данные хранятся только в этом браузере.</li>
            </ul>
          </section>
        </aside>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        title="Удалить операцию?"
        description={`«${op.title}» на ${formatMoney(op.amount)}. Это действие нельзя отменить.`}
        confirmLabel="Удалить"
        onConfirm={handleDelete}
        onCancel={closeConfirm}
        busy={deleting}
      />
    </div>
  );
}

export default function OperationDetailPage() {
  return <PageGate variant="detail"><DetailContent /></PageGate>;
}
