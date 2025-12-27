package com.opd.controller;

import com.opd.entity.Consultation;
import com.opd.service.ConsultationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/consultations")
public class ConsultationController {

    @Autowired
    private ConsultationService consultationService;

    @PostMapping
    public ResponseEntity<Consultation> addConsultation(@RequestBody Map<String, Object> request) {
        Long appointmentId = Long.parseLong(request.get("appointmentId").toString());
        String heartRate = request.get("heartRate").toString();
        String bloodPressure = request.get("bloodPressure").toString();
        String notes = request.get("notes").toString();

        Consultation consultation = consultationService.addConsultation(
                appointmentId, heartRate, bloodPressure, notes);
        return new ResponseEntity<>(consultation, HttpStatus.CREATED);
    }

    @PutMapping("/{id}/complete")
    public ResponseEntity<Consultation> markComplete(@PathVariable Long id) {
        Consultation consultation = consultationService.markConsultationComplete(id);
        return ResponseEntity.ok(consultation);
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Consultation>> getPatientConsultations(@PathVariable Long patientId) {
        List<Consultation> consultations = consultationService.getCompletedConsultationsByPatient(patientId);
        return ResponseEntity.ok(consultations);
    }

    @GetMapping
    public ResponseEntity<List<Consultation>> getAllConsultations() {
        List<Consultation> consultations = consultationService.getAllConsultations();
        return ResponseEntity.ok(consultations);
    }
}
