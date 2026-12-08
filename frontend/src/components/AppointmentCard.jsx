const STATUS_COLOR_MAP = {
  booked: { backgroundColor: '#dbeafe', color: '#1d4ed8' },
  'checked-in': { backgroundColor: '#ccfbf1', color: '#0f766e' },
  'in-consultation': { backgroundColor: '#ffedd5', color: '#c2410c' },
  completed: { backgroundColor: '#dcfce7', color: '#15803d' },
  cancelled: { backgroundColor: '#f3f4f6', color: '#4b5563' },
};

function formatDate(rawDate) {
  if (!rawDate) return '';
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return String(rawDate);
  const dd = String(parsed.getUTCDate()).padStart(2, '0');
  const mm = String(parsed.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = parsed.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) {
  const pillStyle = STATUS_COLOR_MAP[status] || STATUS_COLOR_MAP.cancelled;

  return (
    <div className="appointment-card">
      <div className="appointment-card-header">
        <strong>#{appointmentNo}</strong>
        <span className="pill-badge" style={pillStyle}>
          {status}
        </span>
      </div>

      <div>
        <strong>Doctor:</strong> {doctorName}
      </div>

      <div>
        <strong>Date:</strong> {formatDate(date)}
      </div>

      <div>
        <strong>Time Slot:</strong> {timeSlot}
      </div>

      <div>
        <strong>Visit Type:</strong> {visitType}
        {visitType === 'video' && <span className="video-tag">VIDEO</span>}
      </div>

      <div>
        <strong>Fee:</strong> ₹{fee}
      </div>

      {status === 'booked' && (
        <button
          type="button"
          className="btn btn-danger"
          style={{ marginTop: '0.5rem' }}
          onClick={() => onCancel(appointmentNo)}
        >
          Cancel
        </button>
      )}
    </div>
  );
}

export default AppointmentCard;
