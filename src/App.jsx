import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import EventList from './components/EventList';
import EventDetails from './components/EventDetails';
import EventForm from './components/EventForm';

export default function App() {
  const navigate = useNavigate();

  return (
    <main className="container">
      <Header />
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route
          path="/events/new"
          element={
            <section>
              <h2>Нова подія</h2>
              <EventForm
                onCancel={() => navigate('/')}
                submitLabel="Створити подію"
              />
            </section>
          }
        />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}
