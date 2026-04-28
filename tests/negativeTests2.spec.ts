import { test } from '../utils/fixtures';
import { expect } from '../utils/custom-exptect';

type ValidationCase = {
    field: 'username' | 'email' | 'password';
    value: string;
    expectedStatus: number;
    expectedMessage: string;
};

const validUser = {
    email: 'valid@email.com',
    password: 'validPass123',
    username: 'validUser'
};

const validationCases: ValidationCase[] = [
    // username
    {
        field: 'username',
        value: 'dd',
        expectedStatus: 422,
        expectedMessage: 'is too short (minimum is 3 characters)'
    },
    {
        field: 'username',
        value: 'ddd',
        expectedStatus: 201,
        expectedMessage: ''
    },
    {
        field: 'username',
        value: 'dddddddddddddddddddd',
        expectedStatus: 201,
        expectedMessage: ''
    },
    {
        field: 'username',
        value: 'ddddddddddddddddddddddd',
        expectedStatus: 422,
        expectedMessage: 'is too long (maximum is 20 characters)'
    },

    // email
    {
        field: 'email',
        value: 'e',
        expectedStatus: 422,
        expectedMessage: 'is invalid'
    },
    {
        field: 'email',
        value: 'testgmail.com',
        expectedStatus: 422,
        expectedMessage: 'is invalid'
    },
    {
        field: 'email',
        value: 'testf7@gmail.com',
        expectedStatus: 201,
        expectedMessage: ''
    },

    // password
    {
        field: 'password',
        value: '12',
        expectedStatus: 422,
        expectedMessage: 'is too short (minimum is 8 characters)'
    },
    {
        field: 'password',
        value: '1234567',
        expectedStatus: 422,
        expectedMessage: 'is too short (minimum is 8 characters)'
    },
    {
        field: 'password',
        value: '12345678',
        expectedStatus: 201,
        expectedMessage: ''
    }
];

validationCases.forEach(({ field, value, expectedStatus, expectedMessage }) => {
    test(`Validation for ${field}: ${value}`, async ({ api }) => {
        const requestBody = {
            user: {
                ...validUser,
                [field]: value
            }
        };

        const response = await api
            .path('/users')
            .body(requestBody)
            .clearAuth()
            .postRequest(expectedStatus);

        if (expectedStatus === 422) {
            expect(response.errors[field][0]).shouldEqual(expectedMessage);
        } else {
            expect(response.errors).not.toHaveProperty(field);
        }
    });
});