import { useNavigate } from 'react-router-dom';

export default function BackButton() {
  const navigate = useNavigate();
  return (
    <button className="back-button" type="button" onClick={() => {
      if (window.history.length > 1) navigate(-1);
      else navigate('/');
    }} aria-label="Вернуться на предыдущую страницу">
      <span aria-hidden="true">←</span> Назад
    </button>
  );
}
