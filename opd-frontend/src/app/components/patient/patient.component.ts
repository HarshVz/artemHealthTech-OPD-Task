import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService, Patient } from '../../services/patient.service';

@Component({
    selector: 'app-patient',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './patient.component.html',
    styleUrls: ['./patient.component.css']
})
export class PatientComponent implements OnInit {
    patients: Patient[] = [];
    searchQuery: string = '';

    newPatient: Patient = {
        name: '',
        gender: '',
        age: 0,
        phoneNumber: ''
    };

    constructor(private patientService: PatientService) { }

    ngOnInit(): void {
        this.loadPatients();
    }

    loadPatients(): void {
        this.patientService.getAllPatients().subscribe({
            next: (data) => this.patients = data,
            error: (err) => console.error('Error loading patients:', err)
        });
    }

    addPatient(): void {
        if (!this.newPatient.name || !this.newPatient.gender ||
            !this.newPatient.age || !this.newPatient.phoneNumber) {
            alert('Please fill all fields');
            return;
        }

        this.patientService.addPatient(this.newPatient).subscribe({
            next: (data) => {
                this.patients.push(data);
                this.resetForm();
                alert('Patient added successfully!');
            },
            error: (err) => console.error('Error adding patient:', err)
        });
    }

    searchPatients(): void {
        if (!this.searchQuery.trim()) {
            this.loadPatients();
            return;
        }

        this.patientService.searchPatients(this.searchQuery).subscribe({
            next: (data) => this.patients = data,
            error: (err) => console.error('Error searching patients:', err)
        });
    }

    deletePatient(id: number | undefined): void {
        if (!id) return;

        if (!confirm('Are you sure you want to delete this patient? This action cannot be undone.')) {
            return;
        }

        this.patientService.deletePatient(id).subscribe({
            next: () => {
                this.patients = this.patients.filter(p => p.id !== id);
                alert('Patient deleted successfully!');
            },
            error: (err) => console.error('Error deleting patient:', err)
        });
    }

    resetForm(): void {
        this.newPatient = {
            name: '',
            gender: '',
            age: 0,
            phoneNumber: ''
        };
    }
}
