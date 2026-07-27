const request = require('supertest');

process.env.DB_NAME ||= 'mobile_doctors_test';
process.env.DB_USER ||= 'postgres';
process.env.DB_PASSWORD ||= 'postgres';
process.env.DB_HOST ||= '127.0.0.1';
process.env.DB_PORT ||= '5432';
process.env.JWT_SECRET ||= 'test-only-jwt-secret';

const db = require('../models/database');
const { app } = require('../app');

describe('authentication and doctor API', () => {
    let patientToken;
    let doctorId;

    beforeAll(async () => {
        await db.authenticate();
        await db.sync({ force: true });
    });

    afterAll(async () => {
        await db.close();
    });

    it('registers a doctor and a patient', async () => {
        const doctor = await request(app).post('/account/signup').send({
            name: 'Dr. Salma Hassan',
            email: 'salma.doctor@example.test',
            password: 'DemoPassword1',
            isDoctor: true,
            specialization: 'Family medicine',
            address: 'Central medical clinic',
            workHours: '09:00–16:00',
            phone: '+20 100 000 0000',
            location: { latitude: 30.0444, longitude: 31.2357 }
        });
        expect(doctor.status).toBe(200);

        const patient = await request(app).post('/account/signup').send({
            name: 'Omar Patient',
            email: 'omar.patient@example.test',
            password: 'DemoPassword1',
            isDoctor: false,
            location: { latitude: null, longitude: null }
        });
        expect(patient.status).toBe(200);
    });

    it('logs in and returns a JWT', async () => {
        const response = await request(app).post('/account/signin').send({
            email: 'omar.patient@example.test',
            password: 'DemoPassword1'
        });

        expect(response.status).toBe(200);
        expect(response.body.accessToken).toEqual(expect.any(String));
        patientToken = response.body.accessToken;
    });

    it('lists doctors without exposing password hashes', async () => {
        const response = await request(app)
            .get('/doctors')
            .set('Authorization', `JWT ${patientToken}`);

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0]).not.toHaveProperty('password');
        expect(response.body[0].doctor.specialization).toBe('Family medicine');
        doctorId = response.body[0].id;
    });

    it('looks up one doctor by user id', async () => {
        const response = await request(app)
            .get(`/doctors/${doctorId}`)
            .set('Authorization', `JWT ${patientToken}`);

        expect(response.status).toBe(200);
        expect(response.body.name).toBe('Dr. Salma Hassan');
        expect(response.body).not.toHaveProperty('password');
    });
});
