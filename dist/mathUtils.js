"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sum = void 0;
const sum = (...nums) => {
    return nums.reduce((a, b) => a + b, 0);
};
exports.sum = sum;
