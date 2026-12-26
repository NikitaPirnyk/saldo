import { Link } from 'react-router-dom';
import { getCategory } from '../data/categories.js';
import { useFinance } from '../context/FinanceContext.jsx';
import { formatShortDate, formatSigned, dayWord, signedAmount } from '../lib/finance.js';
import { IconBadge } from './ui.jsx';

export default function OperationRow({ op, className = '' }) {
  const { categories } = useFinance();
  const cat = getCategory(op.category, op.type, categories);
  return (
    <Link to={`/operations/${op.id}`} className={'op-row ' + className}>
      <span className="op-main">
        <IconBadge icon={cat.icon} color={cat.ink} bg={cat.soft} size={34} iconSize={18} />
        <span className="op-copy">
          <span className="op-title">{op.title}</span>
          <span className="op-sub op-sub--desktop">{(op.note || 'Без комментария') + ' · ' + formatShortDate(op)}</span>
          <span className="op-sub op-sub--mobile">{dayWord(op.date) + ', ' + op.time}</span>
        </span>
      </span>
      <span className={'op-amount' + (op.type === 'income' ? ' is-income' : '')}>{formatSigned(signedAmount(op))}</span>
    </Link>
  );
}
