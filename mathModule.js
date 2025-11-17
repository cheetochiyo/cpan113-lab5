// mathModule.js
export function add(a, b) { /* Your code here */
    console.log(a + b);
}

export function subtract(a, b) { /* Your code here */
    console.log(a - b);
}

export default function multiply(a, b) { /* Your code here */
    console.log(a * b);
}

import { toUpperCase } from './stringModule.js';
 
export function addAndLogUpper(a, b) {
    const result = add(a, b);
    console.log(toUpperCase(result.toString()));
}