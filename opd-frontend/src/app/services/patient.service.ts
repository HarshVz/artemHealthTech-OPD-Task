import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Patient {
    id?: number;
    name: string;
    gender: string;
    age: number;
    phoneNumber: string;
}

@Injectable({
    providedIn: 'root'
})
export class PatientService {
    private apiUrl = 'http://localhost:8080/api/patients';

    constructor(private http: HttpClient) { }

    addPatient(patient: Patient): Observable<Patient> {
        return this.http.post<Patient>(this.apiUrl, patient);
    }

    getAllPatients(): Observable<Patient[]> {
        return this.http.get<Patient[]>(this.apiUrl);
    }

    searchPatients(query: string): Observable<Patient[]> {
        return this.http.get<Patient[]>(`${this.apiUrl}/search?query=${query}`);
    }

    deletePatient(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
