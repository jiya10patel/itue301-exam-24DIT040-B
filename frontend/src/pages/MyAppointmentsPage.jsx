import { useState } from 'react';
import AppointmentCard from '../components/AppointmentCard';

const INITIAL_PREVIEW_APPOINTMENTS = [
  {
    _id: 'a1',
    appointmentNo: 'MS1001',
    doctorName: 'Dr. Priya Sharma',
    date: '2026-12-10T00:00:00.000Z',
    timeSlot: '09:30',
    visitType: 'video',
    status: 'booked',
    fee: 400,
  },
  {
    _id: 'a2',
    appointmentNo: 'MS1002',
    doctorName: 'Dr. Aarav Mehta',
    date: '2026-12-09T00:00:00.000Z',
    timeSlot: '10:30',
    visitType: 'in-person',
    status: 'checked-in',
    fee: 800,
  },
  {
    _id: 'a3',
    appointmentNo: 'MS1003',
    doctorName: 'Dr. Rohan Desai',
    date: '2026-12-08T00:00:00.000Z',
    timeSlot: '11:00',
    visitType: 'in-person',
    status: 'completed',
    fee: 700,
  },
];

function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState(INITIAL_PREVIEW_APPOINTMENTS);

  const handleCancel = (appointmentNo) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.appointmentNo === appointmentNo
          ? { ...item, status: 'cancelled' }
          : item
      )
    );
  };

  return (
    <div>
      <h2>My Appointments</h2>

      <div className="appointments-grid">
        {appointments.map((appt) => (
          <AppointmentCard
            key={appt._id}
            appointmentNo={appt.appointmentNo}
            doctorName={appt.doctorName}
            date={appt.date}
            timeSlot={appt.timeSlot}
            visitType={appt.visitType}
            status={appt.status}
            fee={appt.fee}
            onCancel={handleCancel}
          />
        ))}
      </div>
    </div>
  );
}

export default MyAppointmentsPage;
