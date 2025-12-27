# OPD Mini-Module

A functional OPD (Outpatient Department) mini-module built with **Spring Boot**, **JPA**, **Angular**, and **MySQL**. This application covers:
- Patient Registration & Search
- Appointment Booking
- Doctor Consultation Summary

## Prerequisites

Make sure you have the following installed:
- **Java 17+**
- **Maven 3.8+**
- **Node.js 18+** and **npm**
- **MySQL 8.0+**
- **Angular CLI 17+** (install with: `npm install -g @angular/cli`)

## Database Setup

1. **Start MySQL** and log in:
   ```bash
   mysql -u root -p
   ```

2. **Run the database setup script**:
   ```sql
   source database-setup.sql
   ```
   
   Or manually:
   ```sql
   CREATE DATABASE IF NOT EXISTS opd_db;
   USE opd_db;
   
   INSERT INTO doctors (name, specialization) VALUES 
   ('Dr. Rajesh Kumar', 'General Physician'),
   ('Dr. Priya Sharma', 'Cardiologist'),
   ('Dr. Amit Patel', 'Pediatrician'),
   ('Dr. Sneha Reddy', 'Dermatologist');
   ```

3. **Update database credentials** in `opd-backend/src/main/resources/application.properties` if needed:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=root
   ```

## Backend Setup (Spring Boot)

1. **Navigate to backend directory**:
   ```bash
   cd opd-backend
   ```

2. **Install dependencies and run**:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. **Backend will start on**: `http://localhost:8080`

4. **Verify backend** by accessing: `http://localhost:8080/api/patients`

## Frontend Setup (Angular)

1. **Navigate to frontend directory**:
   ```bash
   cd opd-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm start
   ```
   Or:
   ```bash
   ng serve
   ```

4. **Frontend will start on**: `http://localhost:4200`

5. **Open in browser**: Navigate to `http://localhost:4200`

## Features

### 1. Patient Registration
- **Add Patient**: Name, gender, age, phone number
- **List Patients**: View all registered patients
- **Search**: Search by name or phone number

### 2. Appointment Booking
- **Book Appointment**: Select patient, doctor, date/time
- **View Today's Appointments**: List all appointments for today
- **Status Tracking**: Monitor appointment status (SCHEDULED/COMPLETED)

### 3. Consultation Summary
- **Add Consultation**: Enter vitals (heart rate, blood pressure) and notes
- **Mark Complete**: Update consultation status
- **View Patient History**: See completed consultations for any patient

## API Endpoints

### Patient APIs
- `POST /api/patients` - Add new patient
- `GET /api/patients` - Get all patients
- `GET /api/patients/{id}` - Get patient by ID
- `GET /api/patients/search?query={query}` - Search patients

### Doctor APIs
- `POST /api/doctors` - Add new doctor
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/{id}` - Get doctor by ID

### Appointment APIs
- `POST /api/appointments` - Book appointment
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/today` - Get today's appointments
- `GET /api/appointments/{id}` - Get appointment by ID

### Consultation APIs
- `POST /api/consultations` - Add consultation
- `PUT /api/consultations/{id}/complete` - Mark consultation complete
- `GET /api/consultations` - Get all consultations
- `GET /api/consultations/patient/{patientId}` - Get patient's consultations

## Project Structure

```
ArtemTask/
├── opd-backend/                # Spring Boot Backend
│   ├── src/main/java/com/opd/
│   │   ├── entity/            # JPA Entities
│   │   ├── repository/        # Data Access Layer
│   │   ├── service/           # Business Logic
│   │   ├── controller/        # REST Controllers
│   │   └── config/            # Configuration
│   └── pom.xml                # Maven dependencies
│
├── opd-frontend/              # Angular Frontend
│   ├── src/app/
│   │   ├── components/        # UI Components
│   │   │   ├── patient/
│   │   │   ├── appointment/
│   │   │   └── consultation/
│   │   └── services/          # HTTP Services
│   └── package.json           # npm dependencies
│
└── database-setup.sql         # Database initialization
```

## Testing the Application

### End-to-End Workflow:

1. **Register a Patient**:
   - Go to "Patients" tab
   - Fill in name, gender, age, phone
   - Click "Add Patient"

2. **Book an Appointment**:
   - Go to "Appointments" tab
   - Select the patient and a doctor
   - Choose today's date and time
   - Click "Book Appointment"

3. **Add Consultation**:
   - Go to "Consultations" tab
   - Select the appointment
   - Enter vitals (e.g., HR: 72, BP: 120/80)
   - Add notes
   - Click "Add Consultation"

4. **Mark Consultation Complete**:
   - In the consultations list, click "Complete" button
   - Status changes to "Completed"

5. **View Patient History**:
   - Select a patient from dropdown
   - Click "View Consultations"
   - See all completed consultations

## Troubleshooting

### Backend Issues:
- **Port 8080 already in use**: Stop other services or change port in `application.properties`
- **Database connection error**: Verify MySQL is running and credentials are correct
- **Tables not created**: Check `spring.jpa.hibernate.ddl-auto=update` in properties

### Frontend Issues:
- **Cannot connect to backend**: Ensure backend is running on port 8080
- **CORS errors**: Verify `WebConfig.java` allows `http://localhost:4200`
- **Module not found**: Run `npm install` again

## Technology Stack

- **Backend**: Spring Boot 3.2.1, JPA/Hibernate, MySQL
- **Frontend**: Angular 17, Bootstrap 5, RxJS
- **Build Tools**: Maven, npm/Angular CLI

## License

This is a demo project for educational purposes.
