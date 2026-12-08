const appointmentEvents = require('../events/appointmentEvents');

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

appointmentEvents.on('appointment-booked', async (payload) => {
  try {
    const { appointmentNo, doctorName, date, timeSlot } = payload || {};
    const startTs = new Date().toISOString();
    console.log(
      `[REMINDER] start [${startTs}] Sending SMS for ${appointmentNo} (${doctorName} on ${new Date(date).toISOString().slice(0, 10)} at ${timeSlot})`
    );

    await delay(2000);

    const doneTs = new Date().toISOString();
    console.log(
      `[REMINDER] done [${doneTs}] SMS reminder delivered for ${appointmentNo}`
    );
  } catch (err) {
    console.error('[REMINDER] failed:', err.message);
  }
});
