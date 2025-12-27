import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConsultationService, Consultation } from '../../services/consultation.service';
import { AppointmentService, Appointment } from '../../services/appointment.service';
import { PatientService, Patient } from '../../services/patient.service';

@Component({
    selector: 'app-consultation',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './consultation.component.html',
    styleUrls: ['./consultation.component.css']
})
export class ConsultationComponent implements OnInit {
    consultations: Consultation[] = [];
    appointments: Appointment[] = [];
    patients: Patient[] = [];

    newConsultation = {
        appointmentId: 0,
        heartRate: '',
        bloodPressure: '',
        notes: ''
    };

    selectedPatientId: number = 0;
    completedConsultations: Consultation[] = [];

    constructor(
        private consultationService: ConsultationService,
        private appointmentService: AppointmentService,
        private patientService: PatientService
    ) { }

    ngOnInit(): void {
        this.loadAppointments();
        this.loadPatients();
        this.loadAllConsultations();
    }

    loadAppointments(): void {
        this.appointmentService.getTodayAppointments().subscribe({
            next: (data) => this.appointments = data.filter(a => a.status !== 'COMPLETED'),
            error: (err) => console.error('Error loading appointments:', err)
        });
    }

    loadPatients(): void {
        this.patientService.getAllPatients().subscribe({
            next: (data) => this.patients = data,
            error: (err) => console.error('Error loading patients:', err)
        });
    }

    loadAllConsultations(): void {
        this.consultationService.getAllConsultations().subscribe({
            next: (data) => this.consultations = data,
            error: (err) => console.error('Error loading consultations:', err)
        });
    }

    addConsultation(): void {
        if (!this.newConsultation.appointmentId || !this.newConsultation.heartRate ||
            !this.newConsultation.bloodPressure) {
            alert('Please fill required fields (appointment, heart rate, blood pressure)');
            return;
        }

        this.consultationService.addConsultation(this.newConsultation).subscribe({
            next: (data) => {
                this.consultations.push(data);
                this.resetForm();
                alert('Consultation added successfully!');
            },
            error: (err) => console.error('Error adding consultation:', err)
        });
    }

    markComplete(consultationId: number | undefined): void {
        if (!consultationId) return;

        this.consultationService.markComplete(consultationId).subscribe({
            next: (data) => {
                const index = this.consultations.findIndex(c => c.id === consultationId);
                if (index !== -1) {
                    this.consultations[index] = data;
                }
                alert('Consultation marked as complete!');
                this.loadAppointments(); // Refresh appointments
            },
            error: (err) => console.error('Error marking complete:', err)
        });
    }

    viewPatientConsultations(): void {
        if (!this.selectedPatientId) {
            alert('Please select a patient');
            return;
        }

        this.consultationService.getPatientConsultations(this.selectedPatientId).subscribe({
            next: (data) => {
                this.completedConsultations = data;
            },
            error: (err) => console.error('Error loading patient consultations:', err)
        });
    }

    resetForm(): void {
        this.newConsultation = {
            appointmentId: 0,
            heartRate: '',
            bloodPressure: '',
            notes: ''
        };
    }
}
