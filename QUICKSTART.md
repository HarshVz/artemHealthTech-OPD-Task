# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Database Setup (5 minutes)

1. Make sure MySQL is running
2. Open MySQL command line:
   ```bash
   mysql -u root -p
   ```

3. Create database and add sample doctors:
   ```sql
   CREATE DATABASE IF NOT EXISTS opd_db;
   USE opd_db;
   
   -- Tables will be auto-created by Spring Boot
   -- Just insert sample doctors
   INSERT INTO doctors (name, specialization) VALUES 
   ('Dr. Rajesh Kumar', 'General Physician'),
   ('Dr. Priya Sharma', 'Cardiologist'),
   ('Dr. Amit Patel', 'Pediatrician'),
   ('Dr. Sneha Reddy', 'Dermatologist');
   ```

4. Update credentials in `opd-backend/src/main/resources/application.properties` if needed

### Step 2: Start Backend (2 minutes)

Open a terminal:
```bash
cd opd-backend
mvn spring-boot:run
```

Wait for: `Started OpdBackendApplication` message

Backend will be at: **http://localhost:8080**

### Step 3: Start Frontend (2 minutes)

Open another terminal:
```bash
cd opd-frontend
npm install     # First time only
npm start
```

Frontend will be at: **http://localhost:4200**

## ✅ Verify Setup

1. Open browser: http://localhost:4200
2. You should see "OPD Management System" navigation
3. Try adding a patient in the Patients tab

## 🎯 Demo Flow

1. **Patients Tab**: Add a patient (e.g., "John Doe", Male, 30, "1234567890")
2. **Appointments Tab**: Book appointment for John with a doctor for today
3. **Consultations Tab**: 
   - Add consultation for the appointment
   - Enter vitals (HR: 72, BP: 120/80)
   - Click "Complete" when done
   - View patient history

## 🔧 Troubleshooting

**Backend won't start?**
- Check MySQL is running: `mysql -u root -p`
- Verify credentials in `application.properties`

**Frontend can't connect?**
- Make sure backend is running on port 8080
- Check browser console for errors

**Port already in use?**
- Backend: Change port in `application.properties`
- Frontend: Run `ng serve --port 4300`

## 📁 Project Structure

```
ArtemTask/
├── opd-backend/        → Spring Boot application
├── opd-frontend/       → Angular application  
├── database-setup.sql  → Database initialization
└── README.md          → Full documentation
```

For detailed documentation, see [README.md](README.md)
