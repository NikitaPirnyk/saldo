import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

export default function NotFoundPage() {
  return (
    <div className="page notfound-page">
      <div className="state-card">
        <span className="notfound-code" aria-hidden="true">404</span>
        <h1>Страница не найдена</h1>
        <p>Возможно, ссылка устарела или в адресе ошибка.</p>
        <Link to="/" className="btn btn-primary"><Icon name="home" size={18} /> На главную</Link>
      </div>
    </div>
  );
}
