function DoctorPanel() {
  return (
    <div className="card">
      <h2>Doctor Panel</h2>
      <p style={{ color: '#4b5563' }}>
        Manage today&apos;s patient queue and update appointment statuses
        (booked → checked-in → in-consultation → completed).
      </p>
      <div
        style={{
          marginTop: '1rem',
          padding: '1rem',
          border: '1px dashed #9ca3af',
          borderRadius: '8px',
          backgroundColor: '#f9fafb',
        }}
      >
        Placeholder: Appointment status update controls and doctor availability
        toggle appear here.
      </div>
    </div>
  );
}

export default DoctorPanel;
