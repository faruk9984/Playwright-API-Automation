import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });


const processENV = process.env.TEST_ENV//set environment variable
// const env = processENV || 'qa' //if not set then default is dev
const env = processENV || 'prod' //if not set then default is dev
// console.log(`Running tests environment is: ${env}`)
console.log("Running tests environment is: " + env)


const config = {
    apiUrl: 'https://conduit-api.bondaracademy.com/api',
    userEmail: 'faruk@gmail.com',
    userPassword: '12345678'

}

if (env === 'qa') {
    config.userEmail = 'faruk@gmail.com',
    config.userPassword = '12345678'
}

if (env === 'prod') {
    // if (!process.env.PROD_USERNAME || !process.env.PROD_PASSWORD) {
    //     throw Error('Missing required environment variables for production environment')
    // }

    config.userEmail = process.env.PROD_USERNAME as string,
    config.userPassword = process.env.PROD_PASSWORD as string
}

export { config }  //return config file