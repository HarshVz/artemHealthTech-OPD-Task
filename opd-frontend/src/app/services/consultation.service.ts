import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Appointment } from './appointment.service';

export interface Consultation {
    id?: number;
    appointment: Appointment;
    heartRate: string;
    bloodPressure: string;
    notes: string;
    completed: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class ConsultationService {
    private apiUrl = 'http://localhost:8080/api/consultations';

    constructor(private http: HttpClient) { }

    addConsultation(consultation: any): Observable<Consultation> {
        return this.http.post<Consultation>(this.apiUrl, consultation);
    }

    markComplete(id: number): Observable<Consultation> {
        return this.http.put<Consultation>(`${this.apiUrl}/${id}/complete`, {});
    }

    getPatientConsultations(patientId: number): Observable<Consultation[]> {
        return this.http.get<Consultation[]>(`${this.apiUrl}/patient/${patientId}`);
    }

    getAllConsultations(): Observable<Consultation[]> {
        return this.http.get<Consultation[]>(this.apiUrl);
    }
}
