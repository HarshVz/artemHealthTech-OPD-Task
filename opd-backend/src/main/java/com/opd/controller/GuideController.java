package com.opd.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.*;

@RestController
@RequestMapping("/api/guide")
public class GuideController {

    @GetMapping
    public Map<String, Object> getApiGuide() {
        Map<String, Object> guide = new LinkedHashMap<>();

        guide.put("title", "OPD Management System - API Guide");
        guide.put("version", "1.0");
        guide.put("baseUrl", "http://localhost:8080/api");
        guide.put("frontendUrl", "http://localhost:4200");

        Map<String, List<Map<String, String>>> endpoints = new LinkedHashMap<>();

        // Patient Routes
        List<Map<String, String>> patientRoutes = new ArrayList<>();
        patientRoutes.add(createRoute("POST", "/patients", "Add a new patient",
                "Patient object (name, gender, age, phoneNumber)"));
        patientRoutes.add(createRoute("GET", "/patients", "Get all patients", "None"));
        patientRoutes.add(createRoute("GET", "/patients/{id}", "Get patient by ID", "None"));
        patientRoutes.add(createRoute("GET", "/patients/search?query={query}", "Search patients by name or phone",
                "query parameter"));
        patientRoutes.add(createRoute("DELETE", "/patients/{id}", "Delete a patient", "None"));
        endpoints.put("Patients", patientRoutes);

        // Doctor Routes
        List<Map<String, String>> doctorRoutes = new ArrayList<>();
        doctorRoutes.add(createRoute("POST", "/doctors", "Add a new doctor",
                "Doctor object (name, specialization, phoneNumber)"));
        doctorRoutes.add(createRoute("GET", "/doctors", "Get all doctors", "None"));
        doctorRoutes.add(createRoute("GET", "/doctors/{id}", "Get doctor by ID", "None"));
        endpoints.put("Doctors", doctorRoutes);

        // Appointment Routes
        List<Map<String, String>> appointmentRoutes = new ArrayList<>();
        appointmentRoutes.add(createRoute("POST", "/appointments", "Book a new appointment",
                "patientId, doctorId, appointmentDate, appointmentTime"));
        appointmentRoutes.add(createRoute("GET", "/appointments", "Get all appointments", "None"));
        appointmentRoutes.add(createRoute("GET", "/appointments/today", "Get today's appointments", "None"));
        appointmentRoutes.add(createRoute("GET", "/appointments/{id}", "Get appointment by ID", "None"));
        appointmentRoutes.add(createRoute("PUT", "/appointments/{id}/cancel", "Cancel an appointment", "None"));
        endpoints.put("Appointments", appointmentRoutes);

        // Consultation Routes
        List<Map<String, String>> consultationRoutes = new ArrayList<>();
        consultationRoutes.add(createRoute("POST", "/consultations", "Add a new consultation",
                "appointmentId, heartRate, bloodPressure, notes"));
        consultationRoutes.add(createRoute("GET", "/consultations", "Get all consultations", "None"));
        consultationRoutes.add(
                createRoute("GET", "/consultations/patient/{patientId}", "Get consultations by patient ID", "None"));
        consultationRoutes
                .add(createRoute("PUT", "/consultations/{id}/complete", "Mark consultation as complete", "None"));
        endpoints.put("Consultations", consultationRoutes);

        guide.put("endpoints", endpoints);

        // Add common status codes
        Map<String, String> statusCodes = new LinkedHashMap<>();
        statusCodes.put("200", "OK - Request successful");
        statusCodes.put("201", "Created - New resource created successfully");
        statusCodes.put("204", "No Content - Delete successful");
        statusCodes.put("400", "Bad Request - Invalid input");
        statusCodes.put("404", "Not Found - Resource not found");
        statusCodes.put("500", "Internal Server Error - Server error");
        guide.put("statusCodes", statusCodes);

        return guide;
    }

    private Map<String, String> createRoute(String method, String path, String description, String body) {
        Map<String, String> route = new LinkedHashMap<>();
        route.put("method", method);
        route.put("path", path);
        route.put("description", description);
        route.put("requestBody", body);
        return route;
    }
}
