import type { LogicalExpression } from "./expression";
import type { Value } from "./value";

export type OperatorArgument<TValue extends Value> = {
  expression: LogicalExpression;
  evaluate: () => TValue;
};

export interface Operators<TValue extends Value = Value> {
  ternary: (
    left: OperatorArgument<TValue>,
    middle: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  add: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  in: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  notIn: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  sub: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  div: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  mul: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  greaterThan: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  lessThan: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  greaterThanOrEqual: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  lessThanEqual: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  notEquals: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  equals: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  and: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  or: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  bitAnd: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  bitOr: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  bitXor: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  bitLeftShift: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  bitRightShift: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  modulus: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  exponentiation: (
    left: OperatorArgument<TValue>,
    right: OperatorArgument<TValue>,
  ) => TValue;
  not: (left: OperatorArgument<TValue>) => TValue;
  bitComplement: (left: OperatorArgument<TValue>) => TValue;
  negate: (left: OperatorArgument<TValue>) => TValue;
}
