import React, { useState } from 'react';
import { Calendar, Plus, Clock, User, X, Edit, Trash2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

function AppointmentsPage() {
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [pastAppointments, setPastAppointments] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showPastAppointments, setShowPastAppointments] = useState(false);
  const [showCounselors, setShowCounselors] = useState(false);
  const { t } = useLanguage();
  const { user } = useAuth();

  const counselors = [
    { id: 1, name: 'Dr. Sarah Smith', specialization: 'Anxiety & Depression', rating: 4.9, available: true },
    { id: 2, name: 'Dr. Amit Patel', specialization: 'Academic Stress', rating: 4.8, available: true },
    { id: 3, name: 'Dr. Priya Sharma', specialization: 'Relationship Issues', rating: 4.7, available: false },
    { id: 4, name: 'Dr. Rajesh Kumar', specialization: 'Trauma & PTSD', rating: 4.9, available: true }
  ];

  const handleBookAppointment = () => {
    setShowBookingModal(true);
    console.log('Opening booking modal...');
  };

  const handleViewPastAppointments = () => {
    setShowPastAppointments(true);
    console.log('Viewing past appointments...');
  };

  const handleBrowseCounselors = () => {
    setShowCounselors(true);
    console.log('Browsing counselors...');
  };

  const handleCancelAppointment = (appointmentId) => {
    setUpcomingAppointments(prev => prev.filter(apt => apt.id !== appointmentId));
    console.log('Appointment cancelled:', appointmentId);
  };

  const handleRescheduleAppointment = (appointmentId) => {
    console.log('Rescheduling appointment:', appointmentId);
    alert('Reschedule functionality would open here');
  };
  const isCounselor = user?.role === 'counselor';

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="p-4 bg-success-100 rounded-xl">
            <Calendar className="h-8 w-8 text-success-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">{isCounselor ? 'My Sessions' : 'Appointments'}</h1>
            <p className="text-neutral-600 text-lg">{isCounselor ? 'View and manage your scheduled student sessions' : 'Schedule and manage your counseling sessions'}</p>
          </div>
        </div>
        {!isCounselor && (
        <button 
          onClick={handleBookAppointment}
          className="btn-primary inline-flex items-center px-6 py-3 text-lg hover:scale-105 transition-transform"
        >
          <Plus className="mr-3 h-5 w-5" />
          Book Appointment
        </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-6">{isCounselor ? 'Upcoming Sessions' : 'Upcoming Appointments'}</h2>
          {upcomingAppointments.length === 0 ? (
            <div className="card text-center py-12">
              <div className="p-4 bg-neutral-100 rounded-full w-16 h-16 mx-auto mb-4">
                <Calendar className="h-8 w-8 text-neutral-400" />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-2">{isCounselor ? 'No Upcoming Sessions' : 'No Upcoming Appointments'}</h3>
              <p className="text-neutral-600 mb-4">
                {isCounselor ? "You don't have any scheduled sessions yet." : "You don't have any scheduled appointments yet."}
              </p>
              {!isCounselor && (
              <button
                onClick={handleBookAppointment}
                className="btn-primary inline-flex items-center px-4 py-2"
              >
                <Plus className="mr-2 h-4 w-4" />
                Book Your First Appointment
              </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-success-100 rounded-lg">
                        <User className="h-5 w-5 text-success-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-neutral-900">{appointment.counselor}</h3>
                        <p className="text-sm text-neutral-600">{appointment.type}</p>
                        <p className="text-xs text-neutral-500">{appointment.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        appointment.status === 'confirmed' 
                          ? 'bg-success-100 text-success-700' 
                          : 'bg-warning-100 text-warning-700'
                      }`}>
                        {appointment.status}
                      </span>
                      <button
                        onClick={() => handleRescheduleAppointment(appointment.id)}
                        className="p-1 text-neutral-400 hover:text-primary-600 transition-colors"
                        title="Reschedule"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleCancelAppointment(appointment.id)}
                        className="p-1 text-neutral-400 hover:text-danger-600 transition-colors"
                        title="Cancel"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Quick Actions</h2>
          <div className="space-y-4">
            {isCounselor ? (
              <>
                <button 
                  onClick={handleViewPastAppointments}
                  className="w-full btn-primary text-left hover:scale-105 transition-transform"
                >
                  <Clock className="mr-2 h-4 w-4" />
                  View Past Sessions
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={handleBookAppointment}
                  className="w-full btn-primary text-left hover:scale-105 transition-transform"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Book New Appointment
                </button>
                <button 
                  onClick={handleViewPastAppointments}
                  className="w-full btn-outline text-left hover:scale-105 transition-transform"
                >
                  <Clock className="mr-2 h-4 w-4" />
                  View Past Appointments
                </button>
                <button 
                  onClick={handleBrowseCounselors}
                  className="w-full btn-outline text-left hover:scale-105 transition-transform"
                >
                  <User className="mr-2 h-4 w-4" />
                  Browse Counselors
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Book New Appointment</h3>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-neutral-600 mb-4">
              This would open a full booking form with counselor selection, date/time picker, and session type selection.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowBookingModal(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowBookingModal(false);
                  alert('Appointment booking form would open here');
                }}
                className="btn-primary flex-1"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Past Appointments Modal */}
      {showPastAppointments && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Past Appointments</h3>
              <button
                onClick={() => setShowPastAppointments(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {pastAppointments.length === 0 ? (
              <div className="text-center py-8">
                <Clock className="h-12 w-12 mx-auto mb-4 text-neutral-300" />
                <p className="text-neutral-600">No past appointments found.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pastAppointments.map((appointment) => (
                  <div key={appointment.id} className="card">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{appointment.counselor}</h4>
                        <p className="text-sm text-neutral-600">{appointment.date}</p>
                      </div>
                      <span className="text-sm text-neutral-500">{appointment.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Counselors Modal */}
      {showCounselors && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Available Counselors</h3>
              <button
                onClick={() => setShowCounselors(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              {counselors.map((counselor) => (
                <div key={counselor.id} className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{counselor.name}</h4>
                      <p className="text-sm text-neutral-600">{counselor.specialization}</p>
                      <div className="flex items-center mt-1">
                        <span className="text-sm text-warning-600">★ {counselor.rating}</span>
                        <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                          counselor.available 
                            ? 'bg-success-100 text-success-700' 
                            : 'bg-neutral-100 text-neutral-700'
                        }`}>
                          {counselor.available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setShowCounselors(false);
                        alert(`Booking appointment with ${counselor.name}`);
                      }}
                      disabled={!counselor.available}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Book
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AppointmentsPage;
