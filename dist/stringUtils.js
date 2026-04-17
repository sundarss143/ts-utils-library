"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reverse = exports.capitalize = void 0;
const capitalize = (text) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
};
exports.capitalize = capitalize;
const reverse = (text) => {
    return text.split("").reverse().join("");
};
exports.reverse = reverse;
