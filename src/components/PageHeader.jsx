import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PageHeader({ title, backTo }) {
  const navigate = useNavigate();

  function handleBack() {
    if (backTo) {
      navigate(backTo);
      return;
    }

    navigate(-1);
  }

  return (
    <header className="page-header">
      <button className="icon-button" type="button" onClick={handleBack} aria-label="Go back">
        <ArrowLeft size={24} />
      </button>
      <h1>{title}</h1>
    </header>
  );
}
