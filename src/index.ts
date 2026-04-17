import { capitalize, reverse } from "./stringUtils";
import { removeDuplicates } from "./arrayUtils";
import { sum } from "./mathUtils";
import { Logger } from "./logger";

const logger = new Logger();

logger.log(capitalize("sundar"));
logger.log(reverse("typescript"));
logger.log(removeDuplicates([1, 2, 2, 3]).toString());
logger.log(sum(10, 20, 30).toString());