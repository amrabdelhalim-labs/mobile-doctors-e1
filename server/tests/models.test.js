process.env.DB_NAME ||= 'mobile_doctors_test';
process.env.DB_USER ||= 'postgres';
process.env.DB_PASSWORD ||= 'postgres';
process.env.DB_HOST ||= '127.0.0.1';
process.env.DB_PORT ||= '5432';

const { User, Doctor } = require('../models');

describe('User model validation', () => {
    it('requires a valid name, email, and password', async () => {
        const user = User.build({ name: 'A', email: 'invalid', password: null });
        await expect(user.validate()).rejects.toMatchObject({
            name: 'SequelizeValidationError'
        });
    });

    it('applies the patient role by default', async () => {
        const user = User.build({
            name: 'Test Patient',
            email: 'patient@example.test',
            password: 'hashed-password'
        });
        await user.validate();
        expect(user.isDoctor).toBe(false);
    });
});

describe('Doctor model validation', () => {
    it('requires the linked user and professional profile fields', async () => {
        const doctor = Doctor.build({});
        await expect(doctor.validate()).rejects.toMatchObject({
            name: 'SequelizeValidationError'
        });
    });

    it('accepts a complete doctor profile', async () => {
        const doctor = Doctor.build({
            userId: 1,
            specialization: 'Cardiology',
            address: 'Downtown clinic',
            workHours: '09:00–16:00',
            phone: '+20 100 000 0000'
        });
        await expect(doctor.validate()).resolves.toBeDefined();
    });
});
