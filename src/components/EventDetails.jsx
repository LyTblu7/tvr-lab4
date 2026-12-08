import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEvents, deleteEvent } from '../features/eventsSlice';
import EventForm from './EventForm';

const TYPE_LABELS = {
  study: 'Навчання',
  work: 'Робота',
  personal: 'Особисте',
  leisure: 'Відпочинок'
};

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.events);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchEvents());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return <p className="status-box">Завантаження події...</p>;
  }

  if (status === 'failed') {
    return <p className="error-box">Помилка: {error}</p>;
  }

  const event = items.find((item) => String(item.id) === String(id));

  if (!event) {
    return (
      <section>
        <h2>Подію не знайдено</h2>
        <div className="actions">
          <Link to="/" className="btn btn-primary">
            Назад до списку
          </Link>
        </div>
      </section>
    );
  }

  const handleDelete = async () => {
    if (window.confirm(`Видалити подію «${event.title}»?`)) {
      try {
        await dispatch(deleteEvent(event.id)).unwrap();
        navigate('/');
      } catch {
        // Помилка зберігається у стані Redux
      }
    }
  };

  if (isEditing) {
    return (
      <section>
        <h2>Редагування події</h2>
        <EventForm
          initialData={event}
          onSuccess={() => setIsEditing(false)}
          onCancel={() => setIsEditing(false)}
          submitLabel="Зберегти зміни"
        />
      </section>
    );
  }

  return (
    <section>
      <h2>{event.title}</h2>

      <div className="details-meta">
        <p><strong>Дата:</strong> {event.date}</p>
        <p><strong>Час:</strong> {event.time}</p>
        <p><strong>Місце:</strong> {event.location}</p>
        <p><strong>Тип:</strong> {TYPE_LABELS[event.type] || event.type}</p>
      </div>

      <div className="actions">
        <button type="button" onClick={() => setIsEditing(true)} className="btn-primary">
          Редагувати
        </button>
        <button type="button" onClick={handleDelete} className="btn-danger">
          Видалити
        </button>
        <Link to="/" className="btn">
          Назад до списку
        </Link>
      </div>
    </section>
  );
}
