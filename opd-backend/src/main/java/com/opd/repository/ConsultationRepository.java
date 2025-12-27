package com.opd.repository;

import com.opd.entity.Consultation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ConsultationRepository extends JpaRepository<Consultation, Long> {

    @Query("SELECT c FROM Consultation c WHERE c.appointment.patient.id = :patientId AND c.completed = true")
    List<Consultation> findCompletedConsultationsByPatientId(Long patientId);

    List<Consultation> findByCompleted(Boolean completed);
}
