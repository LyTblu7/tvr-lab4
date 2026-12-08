import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEvents } from '../features/eventsSlice';
import EventCard from './EventCard';

export default function EventList() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.events);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchEvents());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return <p className="status-box">Завантаження подій...</p>;
  }

  if (status === 'failed') {
    return (
      <div className="error-box">
        <p>Помилка: {error}</p>
        <div className="actions">
          <button type="button" onClick={() => dispatch(fetchEvents())}>
            Спробувати ще раз
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return <p className="empty-text">Подій поки що немає.</p>;
  }

  const sortedEvents = [...items].sort((a, b) => {
    const dtA = `${a.date}T${a.time || '00:00'}`;
    const dtB = `${b.date}T${b.time || '00:00'}`;
    return dtA.localeCompare(dtB);
  });

  return (
    <div className="event-list">
      {sortedEvents.map((item) => (
        <EventCard key={item.id} event={item} />
      ))}
    </div>
  );
}
