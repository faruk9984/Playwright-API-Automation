import { APIRequestContext } from "@playwright/test"
import { expect } from "@playwright/test"
import { APILogger } from "./logger"
import { test } from "@playwright/test"

export class RequestHandler {

    private request: APIRequestContext
    private defaultBaseUrl: string
    private logger: APILogger

    private baseUrl: string | undefined
    private apiPath: string = ''
    private queryParams: object = {}
    private apiHeaders: Record<string, string> = {}
    private apiBody: object = {}
    private defaultAuthToken: string
    private clearAuthFlag: boolean = false


    constructor(request: APIRequestContext, apiBaseUrl: string, logger: APILogger, authToken: string = '') {
        this.request = request
        this.defaultBaseUrl = apiBaseUrl
        this.logger = logger
        this.defaultAuthToken = authToken
    }


    url(url: string) {
        this.baseUrl = url
        // console.log(this.baseUrl)
        return this

    }

    path(path: string) {
        this.apiPath = path
        // console.log(this.apiPath)
        return this

    }

    params(params: object) {
        this.queryParams = params
        // console.log(this.queryParams)
        return this

    }

    headers(headers: Record<string, string>) {
        this.apiHeaders = headers
        // console.log(this.apiHeaders)
        return this

    }

    body(body: object) {
        this.apiBody = body
        // console.log(this.apiBody)
        return this

    }

    clearAuth() {
        this.clearAuthFlag = true
        return this
    }



    async getRequest(statusCode: number) {
        let responseJSON: any

        const url = this.getUrl()
        await test.step(`GET Request To: ${url}`, async () => {
            // this.logger.logRequest('GET', url, this.apiHeaders)
            this.logger.logRequest('GET', url, this.getHeaders())
            const response = await this.request.get(url, {
                // headers: this.apiHeaders
                headers: this.getHeaders()

            })
            this.cleanupFields()
            const actualStatus = response.status()
            responseJSON = await response.json()

            this.logger.logResponse(actualStatus, responseJSON)
            this.statusCodeValidator(actualStatus, statusCode, this.getRequest)

        })
        return responseJSON
    }


    async postRequest(statusCode: number) {
        let responseJSON: any

        const url = this.getUrl()
        await test.step(`POST Request To: ${url}`, async () => {
            // this.logger.logRequest('POST', url, this.apiHeaders, this.apiBody)
            this.logger.logRequest('POST', url, this.getHeaders(), this.apiBody)
            const response = await this.request.post(url, {
                // headers: this.apiHeaders,
                headers: this.getHeaders(),
                data: this.apiBody
            })
            this.cleanupFields()
            const actualStatus = response.status()
            responseJSON = await response.json()

            this.logger.logResponse(actualStatus, responseJSON)
            this.statusCodeValidator(actualStatus, statusCode, this.postRequest)

        })
        return responseJSON

    }

    async putRequest(statusCode: number) {
        let responseJSON: any

        const url = this.getUrl()
        await test.step(`PUT Request To: ${url}`, async () => {
            // this.logger.logRequest('PUT', url, this.apiHeaders, this.apiBody)
            this.logger.logRequest('PUT', url, this.getHeaders(), this.apiBody)
            const response = await this.request.put(url, {
                // headers: this.apiHeaders,
                headers: this.getHeaders(),
                data: this.apiBody
            })
            this.cleanupFields()
            const actualStatus = response.status()
            const responseJSON = await response.json()
            this.logger.logResponse(actualStatus, responseJSON)
            this.statusCodeValidator(actualStatus, statusCode, this.putRequest)

        })
        return responseJSON
    }

    async deleteRequest(statusCode: number) {
        const url = this.getUrl()
        await test.step(`Delete Request To: ${url}`, async () => {
            // this.logger.logRequest('DELETE', url, this.apiHeaders)
            this.logger.logRequest('DELETE', url, this.getHeaders())
            const response = await this.request.delete(url, {
                // headers: this.apiHeaders
                headers: this.getHeaders()
            })
            this.cleanupFields()
            const actualStatus = response.status()
            this.logger.logResponse(actualStatus)
            this.statusCodeValidator(actualStatus, statusCode, this.deleteRequest)

        })

    }

    private getUrl() {
        // const fullUrl = `${this.baseUrl || this.defaultBaseUrl}${this.apiPath}`
        // const url = new URL(fullUrl)
        const url = new URL(`${this.baseUrl ?? this.defaultBaseUrl}${this.apiPath}`)
        for (const [key, value] of Object.entries(this.queryParams)) {
            url.searchParams.append(key, String(value))
        }
        return url.toString()
    }

    private statusCodeValidator(actualStatus: Number, expectedStatus: Number, callingMethod: Function) {
        if (actualStatus !== expectedStatus) {
            const logs = this.logger.getRecentLogs()
            const error = new Error(`Expected status code ${expectedStatus} but got ${actualStatus}\n\nRecent api activity: \n${logs}`)
            Error.captureStackTrace(error, callingMethod)
            throw error
        }
    }

    private getHeaders() {
        if (!this.clearAuthFlag) {
            return {
                ...this.apiHeaders,
                'Authorization': this.apiHeaders['Authorization'] || this.defaultAuthToken
            }
        }
        return this.apiHeaders
    }

    private cleanupFields() {
        this.baseUrl = undefined
        this.apiPath = ''
        this.queryParams = {}
        this.apiHeaders = {}
        this.apiBody = {}
        this.clearAuthFlag = false
    }


}