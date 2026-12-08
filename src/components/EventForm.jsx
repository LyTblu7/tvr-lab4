import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addEvent, updateEvent } from '../features/eventsSlice';

export default function EventForm({
  initialData = null,
  onSuccess,
  onCancel,
  submitLabel = 'Зберегти'
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.events);

  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    date: initialData?.date || '',
    time: initialData?.time || '',
    location: initialData?.location || '',
    type: initialData?.type || 'study'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Вкажіть назву події';
    if (!formData.date) errs.date = 'Оберіть дату';
    if (!formData.time) errs.time = 'Вкажіть час';
    if (!formData.location.trim()) errs.location = 'Вкажіть місце проведення';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const payload = {
      title: formData.title.trim(),
      date: formData.date,
      time: formData.time,
      location: formData.location.trim(),
      type: formData.type
    };

    try {
      if (initialData) {
        await dispatch(updateEvent({ ...initialData, ...payload })).unwrap();
        if (onSuccess) onSuccess();
      } else {
        await dispatch(addEvent(payload)).unwrap();
        navigate('/');
      }
    } catch {
      // Помилка відображається зі стану Redux
    }
  };

  const isLoading = status === 'loading';

  return (
    <form onSubmit={handleSubmit} noValidate>
      {status === 'failed' && error && (
        <p className="error-box">Помилка: {error}</p>
      )}

      <div className="form-group">
        <label htmlFor="field-title">Назва події *</label>
        <input
          id="field-title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Наприклад: Захист ЛБ4 з ТВР"
        />
        {errors.title && <span className="error-msg">{errors.title}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="field-date">Дата *</label>
          <input
            id="field-date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <span className="error-msg">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="field-time">Час *</label>
          <input
            id="field-time"
            name="time"
            type="time"
            value={formData.time}
            onChange={handleChange}
          />
          {errors.time && <span className="error-msg">{errors.time}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="field-location">Місце проведення *</label>
          <input
            id="field-location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="Аудиторія або посилання"
          />
          {errors.location && <span className="error-msg">{errors.location}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="field-type">Тип події</label>
          <select id="field-type" name="type" value={formData.type} onChange={handleChange}>
            <option value="study">Навчання</option>
            <option value="work">Робота</option>
            <option value="personal">Особисте</option>
            <option value="leisure">Відпочинок</option>
          </select>
        </div>
      </div>

      <div className="actions">
        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? 'Збереження...' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={isLoading}>
            Скасувати
          </button>
        )}
      </div>
    </form>
  );
}
