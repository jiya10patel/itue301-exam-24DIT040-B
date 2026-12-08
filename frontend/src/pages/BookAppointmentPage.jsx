import { useState } from 'react';

const TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
];

const PREVIEW_DOCTORS = [
  { _id: '1', name: 'Dr. Priya Sharma', specialization: 'Dermatology', consultationFee: 500, isAvailable: true },
  { _id: '2', name: 'Dr. Aarav Mehta', specialization: 'Cardiology', consultationFee: 800, isAvailable: true },
  { _id: '3', name: 'Dr. Rohan Desai', specialization: 'Orthopedics', consultationFee: 700, isAvailable: true },
];

function BookAppointmentPage() {
  const [doctors] = useState(PREVIEW_DOCTORS);
  const [doctorId, setDoctorId] = useState(PREVIEW_DOCTORS[0]._id);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState('in-person');
  const [message, setMessage] = useState('');

  // Derived during render (not stored in separate state)
  const selectedDoctor = doctors.find((doc) => doc._id === doctorId);
  const payableFee = selectedDoctor
    ? visitType === 'video'
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(
      `Appointment preview prepared with ${selectedDoctor?.name} on ${date} at ${timeSlot} (${visitType}) — Payable fee: ₹${payableFee}`
    );
  };

  return (
    <div className="card" style={{ maxWidth: '540px', margin: '0 auto' }}>
      <h2>Book an Appointment</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="doctor">Doctor</label>
          <select
            id="doctor"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            required
          >
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id} disabled={!doc.isAvailable}>
                {doc.name} — {doc.specialization} (₹{doc.consultationFee})
                {!doc.isAvailable ? ' [Unavailable]' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Appointment Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="timeSlot">Time Slot</label>
          <select
            id="timeSlot"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="visitType">Visit Type</label>
          <select
            id="visitType"
            value={visitType}
            onChange={(e) => setVisitType(e.target.value)}
            required
          >
            <option value="in-person">In-Person (100% fee)</option>
            <option value="video">Video Consultation (20% off)</option>
          </select>
        </div>

        <div className="fee-banner">Payable fee: ₹{payableFee}</div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Confirm Booking
        </button>
      </form>

      {message && <div className="alert alert-success">{message}</div>}
    </div>
  );
}

export default BookAppointmentPage;
