export const EVALUATOR_ERROR_MESSAGE_NO_ARGUMENTS = "No arguments";
export const EVALUATOR_ERROR_MESSAGE_METHOD_NOT_IMPLEMENTED =
  "Method not implemented";
export const EVALUATOR_ERROR_MESSAGE_INVALID_BOOLEAN_VALUE =
  "Invalid boolean value";
export const evaluatorErrorMessageExpectedNumberGotNothing =
  "Expected number, got nothing";
export const evaluatorErrorMessageExpectedNumber = (type: string): string =>
  `Expected number, got ${type}`;

export const evaluatorErrorMessageMissingParameter = (type: string): string =>
  `Parameter "${type}" not found`;
