import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patient } from './patient.service';
import { Doctor } from './doctor.service';

export interface Appointment {
    id?: number;
    patient: Patient;
    doctor: Doctor;
    appointmentDate: string;
    appointmentTime: string;
    status: string;
}

@Injectable({
    providedIn: 'root'
})
export class AppointmentService {
    private apiUrl = 'http://localhost:8080/api/appointments';

    constructor(private http: HttpClient) { }

    bookAppointment(appointment: any): Observable<Appointment> {
        return this.http.post<Appointment>(this.apiUrl, appointment);
    }

    getAllAppointments(): Observable<Appointment[]> {
        return this.http.get<Appointment[]>(this.apiUrl);
    }

    getTodayAppointments(): Observable<Appointment[]> {
        return this.http.get<Appointment[]>(`${this.apiUrl}/today`);
    }

    cancelAppointment(id: number): Observable<Appointment> {
        return this.http.put<Appointment>(`${this.apiUrl}/${id}/cancel`, {});
    }
}
