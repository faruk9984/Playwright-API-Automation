import { expect as baseExpect } from '@playwright/test';
import { APILogger } from './logger';
import { validateSchema } from './schema-validator';
import { promises } from 'dns';

let apiLogger: APILogger;
export const setCustomExpectLogger = (logger: APILogger) => {
    apiLogger = logger;
}

declare global {
    namespace PlaywrightTest {
        interface Matchers<R, T> {
            shouldEqual(expected: T): R;
            shouldBeLessThanOrEqualEqual(expected: T): R;
            shouldMatchSchema(dirName: string, fileName: string, createSchemaFlag?: boolean): Promise<R>;

        }
    }
}

export const expect = baseExpect.extend({
    async shouldMatchSchema(received: any, dirName: string, fileName: string, createSchemaFlag: boolean = false) {
        let pass: boolean;
        let message: string = ''

        try {
            await validateSchema(dirName, fileName, received, createSchemaFlag);
            pass = true;
            message = `Schema validation passed`
        } catch (e: any) {
            pass = false;
            const logs = apiLogger.getRecentLogs();
            message = `${e.message}\n\nRecent API Logs: \n${logs}`
        }


        return {
            message: () => message,
            pass,
        };
    },


    shouldEqual(received: any, expected: any) {
        let pass: boolean;
        let logs: string = ''

        try {
            baseExpect(received).toEqual(expected);
            pass = true;
            if (this.isNot) {
                logs = apiLogger.getRecentLogs();
            }
        } catch (e: any) {
            pass = false;
            logs = apiLogger.getRecentLogs();
        }


        const hint = this.isNot ? 'not ' : ''
        const message = this.utils.matcherHint("shouldEqual", undefined, undefined, { isNot: this.isNot }) +
            '\n\n' +
            `Expected: ${hint} ${this.utils.printExpected(expected)}\n` +
            `Received: ${this.utils.printReceived(received)}\n\n` +
            `Recent API Logs: \n${logs}`

        return {
            message: () => message,
            pass,
        };
    },

    shouldBeLessThanOrEqualEqual(received: any, expected: any) {
        let pass: boolean;
        let logs: string = ''

        try {
            baseExpect(received).toBeLessThanOrEqual(expected);
            pass = true;
            if (this.isNot) {
                logs = apiLogger.getRecentLogs();
            }
        } catch (e: any) {
            pass = false;
            logs = apiLogger.getRecentLogs();
        }


        const hint = this.isNot ? 'not ' : ''
        const message = this.utils.matcherHint("shouldBeLessThanOrEqualEqual", undefined, undefined, { isNot: this.isNot }) +
            '\n\n' +
            `Expected: ${hint} ${this.utils.printExpected(expected)}\n` +
            `Received: ${this.utils.printReceived(received)}\n\n` +
            `Recent API Logs: \n${logs}`

        return {
            message: () => message,
            pass,
        };
    }

})