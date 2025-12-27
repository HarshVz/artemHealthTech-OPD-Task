package com.opd.service;

import com.opd.entity.Appointment;
import com.opd.entity.Consultation;
import com.opd.repository.ConsultationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ConsultationService {

    @Autowired
    private ConsultationRepository consultationRepository;

    @Autowired
    private AppointmentService appointmentService;

    public Consultation addConsultation(Long appointmentId, String heartRate,
            String bloodPressure, String notes) {
        Appointment appointment = appointmentService.getAppointmentById(appointmentId);

        Consultation consultation = new Consultation();
        consultation.setAppointment(appointment);
        consultation.setHeartRate(heartRate);
        consultation.setBloodPressure(bloodPressure);
        consultation.setNotes(notes);
        consultation.setCompleted(false);

        return consultationRepository.save(consultation);
    }

    public Consultation markConsultationComplete(Long consultationId) {
        Consultation consultation = consultationRepository.findById(consultationId)
                .orElseThrow(() -> new RuntimeException("Consultation not found with id: " + consultationId));

        consultation.setCompleted(true);
        consultation.getAppointment().setStatus("COMPLETED");

        return consultationRepository.save(consultation);
    }

    public List<Consultation> getCompletedConsultationsByPatient(Long patientId) {
        return consultationRepository.findCompletedConsultationsByPatientId(patientId);
    }

    public List<Consultation> getAllConsultations() {
        return consultationRepository.findAll();
    }
}
