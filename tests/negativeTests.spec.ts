import { test } from '../utils/fixtures';
import { expect } from '../utils/custom-exptect';


[
    { userName: 'dd', usernameErrorMessage: 'is too short (minimum is 3 characters)' },
    { userName: 'ddd', usernameErrorMessage: '' },
    { userName: 'dddddddddddddddddddd', usernameErrorMessage: '' },
    { userName: 'ddddddddddddddddddddddd', usernameErrorMessage: 'is too long (maximum is 20 characters)' }

].forEach(({ userName, usernameErrorMessage }) => {

    test(`Error message validation for ${userName}`, async ({ api }) => {

        const newUserResponse = await api
            .path('/users')
            .body({
                "user": {
                    "email": "e",
                    "password": "ee",
                    "username": userName
                }
            })
            .clearAuth()
            .postRequest(422)

        if(userName.length == 3 || userName.length == 20) {
            expect(newUserResponse.errors).not.toHaveProperty('username');
        }else{
            expect(newUserResponse.errors.username[0]).shouldEqual(usernameErrorMessage);
        }
        // console.log(newUserResponse)

    })

})


