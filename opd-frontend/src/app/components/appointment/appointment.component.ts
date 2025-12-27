import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService, Appointment } from '../../services/appointment.service';
import { PatientService, Patient } from '../../services/patient.service';
import { DoctorService, Doctor } from '../../services/doctor.service';

@Component({
    selector: 'app-appointment',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './appointment.component.html',
    styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {
    appointments: Appointment[] = [];
    patients: Patient[] = [];
    doctors: Doctor[] = [];

    newAppointment = {
        patientId: 0,
        doctorId: 0,
        appointmentDate: '',
        appointmentTime: '10:00'
    };

    constructor(
        private appointmentService: AppointmentService,
        private patientService: PatientService,
        private doctorService: DoctorService
    ) { }

    ngOnInit(): void {
        this.loadTodayAppointments();
        this.loadPatients();
        this.loadDoctors();
        this.setTodayDate();
    }

    setTodayDate(): void {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        this.newAppointment.appointmentDate = `${year}-${month}-${day}`;
    }

    loadTodayAppointments(): void {
        this.appointmentService.getTodayAppointments().subscribe({
            next: (data) => this.appointments = data,
            error: (err) => console.error('Error loading appointments:', err)
        });
    }

    loadPatients(): void {
        this.patientService.getAllPatients().subscribe({
            next: (data) => this.patients = data,
            error: (err) => console.error('Error loading patients:', err)
        });
    }

    loadDoctors(): void {
        this.doctorService.getAllDoctors().subscribe({
            next: (data) => this.doctors = data,
            error: (err) => console.error('Error loading doctors:', err)
        });
    }

    bookAppointment(): void {
        if (!this.newAppointment.patientId || !this.newAppointment.doctorId ||
            !this.newAppointment.appointmentDate || !this.newAppointment.appointmentTime) {
            alert('Please fill all fields');
            return;
        }

        this.appointmentService.bookAppointment(this.newAppointment).subscribe({
            next: (data) => {
                this.appointments.push(data);
                this.resetForm();
                alert('Appointment booked successfully!');
            },
            error: (err) => console.error('Error booking appointment:', err)
        });
    }

    cancelAppointment(id: number | undefined): void {
        if (!id) return;

        if (!confirm('Are you sure you want to cancel this appointment?')) {
            return;
        }

        this.appointmentService.cancelAppointment(id).subscribe({
            next: (data) => {
                const index = this.appointments.findIndex(a => a.id === id);
                if (index !== -1) {
                    this.appointments[index] = data;
                }
                alert('Appointment cancelled successfully!');
            },
            error: (err) => console.error('Error cancelling appointment:', err)
        });
    }

    resetForm(): void {
        this.newAppointment = {
            patientId: 0,
            doctorId: 0,
            appointmentDate: '',
            appointmentTime: '10:00'
        };
        this.setTodayDate();
    }
}
