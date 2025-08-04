// 3. Build a Small TypeScript Project with Multiple Modules:
// Step 1: Create a math.ts module with some basic math functions (e.g., add, subtract).
// Step 2: Create a utils.ts module with a utility function (e.g., capitalize, logMessage).
// Step 3: Create a main.ts file where you import and use the functions from math.ts and utils.ts.

// Hint: Make sure to organize your functions properly and use appropriate module syntax with export and import.

import {add, subtrack} from "./math";
import { capitalize, logMessage } from "./utils";

const addition = add(2,4);
const result = subtrack(10,8);
const name = capitalize("john");
logMessage(`Addition result is: ${addition}`);
logMessage(`Subtrack result is: ${result}`);
logMessage(`Name is: ${name}`);

