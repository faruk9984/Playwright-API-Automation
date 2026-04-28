import { test } from '../utils/fixtures';
import { expect } from '../utils/custom-exptect';

type FieldType = 'username' | 'email' | 'password';

interface TestCase {
    field: FieldType;
    value: string;
    expectedMessage: string;
}

interface ValidUser {
    email: string;
    password: string;
    username: string;
}

const validUser: ValidUser = {
    email: 'valid@email.com',
    password: 'validPass123',
    username: 'validUser'
};

const testCases: TestCase[] = [
    { field: 'username', value: 'dd', expectedMessage: 'is too short (minimum is 3 characters)' },
    { field: 'username', value: 'ddd', expectedMessage: '' },
    { field: 'username', value: 'dddddddddddddddddddd', expectedMessage: '' },
    { field: 'username', value: 'ddddddddddddddddddddddd', expectedMessage: 'is too long (maximum is 20 characters)' },

    { field: 'email', value: 'e', expectedMessage: 'is invalid' },
    { field: 'email', value: 'testgmail.com', expectedMessage: 'is invalid' },
    { field: 'email', value: 'test@gmail.com', expectedMessage: '' },

    { field: 'password', value: '123', expectedMessage: 'is too short (minimum is 8 characters)' },
    { field: 'password', value: '1234567', expectedMessage: 'is too short (minimum is 8 characters)' },
    { field: 'password', value: '12345678', expectedMessage: '' }
];

testCases.forEach(({ field, value, expectedMessage }: TestCase) => {
    test(`Validation for ${field}: ${value}`, async ({ api }) => {
        const response = await api
            .path('/users')
            .body({
                user: {
                    ...validUser,
                    [field]: value
                }
            })
            .clearAuth()
            .postRequest(422);

        if (expectedMessage === '') {
            expect(response.errors).not.toHaveProperty(field);
        } else {
            expect(response.errors[field][0]).shouldEqual(expectedMessage);
        }
    });
});