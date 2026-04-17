"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeDuplicates = void 0;
const removeDuplicates = (arr) => {
    return [...new Set(arr)];
};
exports.removeDuplicates = removeDuplicates;
