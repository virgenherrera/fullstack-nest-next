"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthResponseSchema = exports.HealthQuerySchema = void 0;
const zod_1 = require("zod");
const constants_1 = require("@packages/constants");
exports.HealthQuerySchema = zod_1.z
    .object({
    appMeta: zod_1.z.coerce
        .string()
        .optional()
        .transform((value) => constants_1.TruthyExpression.test(`${value}`))
        .describe('Set to true to include application metadata (package name and version from package.json) in the health response.'),
    uptime: zod_1.z.coerce
        .string()
        .optional()
        .transform((value) => constants_1.TruthyExpression.test(`${value}`))
        .describe('Set to true to include service uptime information (in seconds) in the health response.'),
})
    .strip();
exports.HealthResponseSchema = zod_1.z
    .object({
    status: zod_1.z
        .literal('OK')
        .describe('Constant health status indicator returned when the service responds.'),
    appMeta: zod_1.z
        .string()
        .optional()
        .describe('Present when `appMeta` query parameter is true and contains the package name and version from package.json.'),
    uptime: zod_1.z
        .string()
        .optional()
        .describe('Present when `uptime` query parameter is true and contains a human-friendly duration describing how long the service has been running.'),
})
    .strict()
    .meta({ title: 'HealthResponseDto' });
