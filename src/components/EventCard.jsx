import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { deleteEvent } from '../features/eventsSlice';

const TYPE_LABELS = {
  study: 'Навчання',
  work: 'Робота',
  personal: 'Особисте',
  leisure: 'Відпочинок'
};

export default function EventCard({ event }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm(`Видалити подію «${event.title}»?`)) {
      dispatch(deleteEvent(event.id));
    }
  };

  return (
    <article className="event-card">
      <div className="event-card-top">
        <span>{TYPE_LABELS[event.type] || event.type}</span>
        <span>{event.date} {event.time}</span>
      </div>

      <h3>
        <Link to={`/events/${event.id}`}>{event.title}</Link>
      </h3>

      <p>Місце: {event.location}</p>

      <div className="actions">
        <Link to={`/events/${event.id}`} className="btn">
          Деталі / Редагувати
        </Link>
        <button type="button" onClick={handleDelete} className="btn-danger">
          Видалити
        </button>
      </div>
    </article>
  );
}
