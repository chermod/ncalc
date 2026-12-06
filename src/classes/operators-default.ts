import type { Operators, OperatorArgument } from "../types/operators";
import type { Value } from "../types/value";
import { NCalcRuntimeError } from "./ncalc-error";

export class OperatorsDefault implements Operators {
  modulus(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue % rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  exponentiation(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue ** rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  in(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "string" && typeof rightValue === "string") {
      return rightValue.includes(leftValue);
    }

    if (!Array.isArray(rightValue)) {
      throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_EXPECTED_ARRAY);
    }

    return rightValue.includes(leftValue);
  }
  notIn(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "string" && typeof rightValue === "string") {
      return !rightValue.includes(leftValue);
    }

    if (!Array.isArray(rightValue)) {
      throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_EXPECTED_ARRAY);
    }

    return !rightValue.includes(leftValue);
  }
  greaterThan(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue > rightValue;
    }

    if (leftValue instanceof Date && rightValue instanceof Date) {
      return leftValue > rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  lessThan(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue < rightValue;
    }

    if (leftValue instanceof Date && rightValue instanceof Date) {
      return leftValue < rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  greaterThanOrEqual(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue >= rightValue;
    }

    if (leftValue instanceof Date && rightValue instanceof Date) {
      return leftValue >= rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  lessThanEqual(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue <= rightValue;
    }

    if (leftValue instanceof Date && rightValue instanceof Date) {
      return leftValue <= rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  notEquals(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "string" && typeof rightValue === "string") {
      return leftValue !== rightValue;
    }

    if (typeof leftValue === "boolean" && typeof rightValue === "boolean") {
      return leftValue !== rightValue;
    }

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue !== rightValue;
    }

    if (leftValue instanceof Date && rightValue instanceof Date) {
      return leftValue.getTime() !== rightValue.getTime();
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }

  equals(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "string" && typeof rightValue === "string") {
      return leftValue === rightValue;
    }
    if (typeof leftValue === "boolean" && typeof rightValue === "boolean") {
      return leftValue === rightValue;
    }

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue === rightValue;
    }

    if (leftValue instanceof Date && rightValue instanceof Date) {
      return leftValue.getTime() === rightValue.getTime();
    }

    throw new NCalcRuntimeError(
      NCalcRuntimeErrorMessageNotImplementedComparison(leftValue, rightValue),
    );
  }
  and(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();

    if (typeof leftValue === "boolean") {
      if (!leftValue) {
        return false;
      }

      const rightValue = right.evaluate();
      if (typeof rightValue !== "boolean") {
        throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_EXPECTED_BOOLEAN);
      }
      return rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  or(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();

    if (typeof leftValue === "boolean") {
      if (leftValue) {
        return true;
      }

      const rightValue = right.evaluate();
      if (typeof rightValue !== "boolean") {
        throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_EXPECTED_BOOLEAN);
      }
      return rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  bitAnd(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue & rightValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  bitOr(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue | rightValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  bitXor(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue ^ rightValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  bitLeftShift(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();
    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue << rightValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  bitRightShift(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue >> rightValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  not(left: OperatorArgument): Value {
    const leftValue = left.evaluate();
    if (typeof leftValue === "boolean") {
      return !leftValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  bitComplement(left: OperatorArgument): Value {
    const leftValue = left.evaluate();
    if (typeof leftValue === "number") {
      return ~leftValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  negate(left: OperatorArgument): Value {
    const leftValue = left.evaluate();
    if (typeof leftValue === "number") {
      return -leftValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  sub(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();
    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue - rightValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  div(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();
    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue / rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }
  mul(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();
    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue * rightValue;
    }
    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }

  add(left: OperatorArgument, right: OperatorArgument): Value {
    const leftValue = left.evaluate();
    const rightValue = right.evaluate();
    if (typeof leftValue === "string" && typeof rightValue === "string") {
      return leftValue + rightValue;
    }

    if (typeof leftValue === "number" && typeof rightValue === "number") {
      return leftValue + rightValue;
    }

    throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED);
  }

  ternary(
    left: OperatorArgument,
    middle: OperatorArgument,
    right: OperatorArgument,
  ): Value {
    const leftValue = left.evaluate();
    if (typeof leftValue !== "boolean") {
      throw new NCalcRuntimeError(RUNTIME_ERROR_MESSAGE_EXPECTED_BOOLEAN);
    }
    return leftValue ? middle.evaluate() : right.evaluate();
  }
}
const RUNTIME_ERROR_MESSAGE_NOT_IMPLEMENTED = "Not implemented";

const RUNTIME_ERROR_MESSAGE_EXPECTED_ARRAY = "Expected array";

const RUNTIME_ERROR_MESSAGE_EXPECTED_BOOLEAN = "Expected boolean";

const NCalcRuntimeErrorMessageNotImplementedComparison = (
  leftValue: Value,
  rightValue: Value,
): string =>
  `Not implemented ${JSON.stringify(leftValue)}=${JSON.stringify(rightValue)}`;
