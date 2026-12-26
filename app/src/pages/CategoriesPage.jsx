import { useCallback, useEffect, useState } from 'react';
import { useFinance } from '../context/FinanceContext.jsx';
import { PageGate } from '../components/StateViews.jsx';
import { PageHeader, IconBadge } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import CategoryModal from '../components/CategoryModal.jsx';
import { formatMoney } from '../lib/finance.js';

function CategoriesContent() {
  const { categories, stats, transactions } = useFinance();
  const [modalOpen, setModalOpen] = useState(false);
  const [highlightId, setHighlightId] = useState(null);
  const closeModal = useCallback(() => setModalOpen(false), []);
  const customCount = categories.filter(c => c.custom).length;

  useEffect(() => {
    if (!highlightId) return;
    const node = document.getElementById('category-' + highlightId);
    node?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [highlightId]);

  return (
    <div className="page categories-page">
      <PageHeader
        className="page-head--categories"
        title="Категории"
        subtitle="Структура расходов: базовые и свои категории"
        right={<button type="button" className="btn btn-primary categories-new-btn" onClick={() => setModalOpen(true)}><Icon name="plus" size={18} stroke={2.1} />Новая категория</button>}
      />
      <div className="categories-lead">
        <p>Категория задаёт иконку, цвет и место в аналитике. Новая категория сразу появится в форме операции, фильтрах и графиках.</p>
        <span>{categories.length} категорий · {customCount} своих</span>
      </div>
      <div className="category-cards">
        {categories.map((c, index) => {
          const catStat = stats.categories.find(s => s.id === c.id) || { amount: 0, pct: 0, share: 0 };
          const count = transactions.filter(op => op.type !== 'income' && op.category === c.id).length;
          return (
            <article key={c.id} id={'category-' + c.id} className={'panel category-card' + (c.custom ? ' is-custom' : '') + (highlightId === c.id ? ' is-new' : '')} style={{ '--i': index }}>
              <div className="category-card__top">
                <IconBadge icon={c.icon} color={c.ink} bg={c.soft} size={48} iconSize={23} />
                <div className="category-card__title"><h2>{c.label}</h2><span>{c.custom ? 'Своя категория' : 'Базовая категория'}</span></div>
                {c.custom ? <span className="category-card__badge">Своя</span> : null}
              </div>
              <div className="category-card__amounts"><strong>{formatMoney(catStat.amount)}</strong><span>{catStat.pct}% расходов</span></div>
              <div className="progress-track" aria-hidden="true"><span style={{ width: `${Math.min(100, catStat.pct)}%`, background: c.color }} /></div>
              <div className="category-card__foot"><span>Операций: {count}</span><span>{formatMoney(catStat.amount / Math.max(1, count) || 0)} в среднем</span></div>
            </article>
          );
        })}
        <button type="button" className="category-add-card" style={{ '--i': categories.length }} onClick={() => setModalOpen(true)}>
          <span className="category-add-card__icon"><Icon name="plus" size={24} /></span>
          <strong>Новая категория</strong>
          <span>Выберите иконку из 32 и свой цвет</span>
        </button>
      </div>
      <CategoryModal open={modalOpen} onClose={closeModal} onCreated={category => setHighlightId(category.id)} />
    </div>
  );
}

export default function CategoriesPage() {
  return <PageGate variant="categories"><CategoriesContent /></PageGate>;
}
