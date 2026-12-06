import { describe, expect, it, vi } from "vitest";
import { EvaluatorDefault } from "./evaluator-default";
import type { Operators } from "../types/operators";

const MockOperators = vi.fn(
  class implements Operators<undefined> {
    ternary = vi.fn();
    add = vi.fn();
    in = vi.fn();
    notIn = vi.fn();
    sub = vi.fn();
    div = vi.fn();
    mul = vi.fn();
    greaterThan = vi.fn();
    lessThan = vi.fn();
    greaterThanOrEqual = vi.fn();
    lessThanEqual = vi.fn();
    notEquals = vi.fn();
    equals = vi.fn();
    and = vi.fn();
    or = vi.fn();
    bitAnd = vi.fn();
    bitOr = vi.fn();
    bitXor = vi.fn();
    bitLeftShift = vi.fn();
    bitRightShift = vi.fn();
    modulus = vi.fn();
    exponentiation = vi.fn();
    not = vi.fn();
    bitComplement = vi.fn();
    negate = vi.fn();
  },
);

describe(EvaluatorDefault, () => {
  it("", () => {
    const operators = new MockOperators();
    const executor = new EvaluatorDefault({
      operators,
      functions: new Map(),
      lazyParams: new Map(),
      params: new Map(),
    });

    const result = executor.logical(
      {
        type: "binary",
        left: {
          type: "value",
          location: null,
          value: {
            type: "constant",
            value: { type: "boolean", value: "true" },
          },
        },
        right: {
          type: "value",
          location: null,
          value: {
            type: "constant",
            value: { type: "boolean", value: "false" },
          },
        },
        location: null,
        operator: "or",
      },
      undefined,
    );

    expect(operators.or).toHaveBeenCalledOnce();
    // expect(result).toBe(true);
  });
});
