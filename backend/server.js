const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for dashboard
const mockData = {
  summary: {
    totalEmployees: 156,
    presentToday: 142,
    absentToday: 14,
    lateArrivals: 8,
    devicesOnline: 12,
    devicesOffline: 2
  },
  recentAttendance: [
    { id: 1, employeeName: 'John Doe', employeeId: 'EMP001', time: '08:45 AM', date: '2024-01-15', status: 'On Time', device: 'Main Entrance' },
    { id: 2, employeeName: 'Jane Smith', employeeId: 'EMP002', time: '09:15 AM', date: '2024-01-15', status: 'Late', device: 'Main Entrance' },
    { id: 3, employeeName: 'Bob Johnson', employeeId: 'EMP003', time: '08:30 AM', date: '2024-01-15', status: 'On Time', device: 'Side Gate' },
    { id: 4, employeeName: 'Alice Williams', employeeId: 'EMP004', time: '08:55 AM', date: '2024-01-15', status: 'On Time', device: 'Main Entrance' },
    { id: 5, employeeName: 'Charlie Brown', employeeId: 'EMP005', time: '09:30 AM', date: '2024-01-15', status: 'Late', device: 'Parking Lot' }
  ],
  devices: [
    { id: 1, name: 'Main Entrance', status: 'online', lastSeen: '2 minutes ago' },
    { id: 2, name: 'Side Gate', status: 'online', lastSeen: '5 minutes ago' },
    { id: 3, name: 'Parking Lot', status: 'online', lastSeen: '1 minute ago' },
    { id: 4, name: 'Back Door', status: 'offline', lastSeen: '2 hours ago' }
  ]
};

// API Routes
app.get('/api/dashboard/summary', (req, res) => {
  res.json(mockData.summary);
});

app.get('/api/dashboard/attendance', (req, res) => {
  res.json(mockData.recentAttendance);
});

app.get('/api/dashboard/devices', (req, res) => {
  res.json(mockData.devices);
});

app.get('/api/dashboard', (req, res) => {
  res.json(mockData);
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
