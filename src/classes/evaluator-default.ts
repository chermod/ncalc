import type { Operators, OperatorArgument } from "../types/operators";
import type {
  BinaryExpression,
  FunctionExpression,
  LogicalExpression,
  TernaryExpression,
  UnaryExpression,
  ValueExpression,
} from "../types/expression";
import { NCalcRuntimeError } from "./ncalc-error";
import type { Value } from "../types/value";
import { AbstractVisitor } from "./abstract-visitor";
import {
  EVALUATOR_ERROR_MESSAGE_NO_ARGUMENTS,
  EVALUATOR_ERROR_MESSAGE_METHOD_NOT_IMPLEMENTED,
  EVALUATOR_ERROR_MESSAGE_INVALID_BOOLEAN_VALUE,
} from "./evaluator-default-messages";

export type LazyParameter<TValue extends Value> = () => TValue;

export type FunctionContext<TValue extends Value> = {
  params: Map<string, Value>;
  lazyParams: Map<string, LazyParameter<TValue>>;
  functions: Map<string, ExpressionFunction<TValue>>;
  operators: Operators<TValue>;
};

export type FunctionArgument = {
  expression: LogicalExpression;
  evaluate: () => unknown;
};

export type ExpressionFunction<TValue extends Value> = (
  args: FunctionArgument[],
  options: FunctionContext<TValue>,
) => TValue;

export type EvaluatorOptions<TValue extends Value> = {
  params: Map<string, Value>;
  lazyParams: Map<string, LazyParameter<TValue>>;
  functions: Map<string, ExpressionFunction<TValue>>;
  calculator: Operators<TValue>;
};

export class EvaluatorDefault<
  TValue extends Value,
> extends AbstractVisitor<TValue> {
  readonly #params: Map<string, Value>;
  readonly #lazyParams: Map<string, LazyParameter<TValue>>;
  readonly #functions: Map<string, ExpressionFunction<TValue>>;
  readonly #calculator: Operators<TValue>;

  constructor({
    params,
    lazyParams,
    functions,
    calculator,
  }: EvaluatorOptions<TValue>) {
    super();
    this.#params = params;
    this.#lazyParams = lazyParams;
    this.#functions = functions;
    this.#calculator = calculator;
  }

  override binary(expression: BinaryExpression): TValue {
    const leftParam: OperatorArgument<TValue> = this.#toOperatorArgument(
      expression.left,
    );
    const rightParam: OperatorArgument<TValue> = this.#toOperatorArgument(
      expression.right,
    );

    switch (expression.operator) {
      case "modulus":
        return this.#calculator.modulus(leftParam, rightParam);
      case "exponentiation":
        return this.#calculator.exponentiation(leftParam, rightParam);
      case "in":
        return this.#calculator.in(leftParam, rightParam);
      case "not-in":
        return this.#calculator.notIn(leftParam, rightParam);
      case "subtraction":
        return this.#calculator.sub(leftParam, rightParam);
      case "addition":
        return this.#calculator.add(leftParam, rightParam);
      case "multiplication":
        return this.#calculator.mul(leftParam, rightParam);
      case "division":
        return this.#calculator.div(leftParam, rightParam);
      case "greater-than":
        return this.#calculator.greaterThan(leftParam, rightParam);
      case "less-than":
        return this.#calculator.lessThan(leftParam, rightParam);
      case "greater-than-equal":
        return this.#calculator.greaterThanOrEqual(leftParam, rightParam);
      case "less-than-equal":
        return this.#calculator.lessThanEqual(leftParam, rightParam);
      case "not-equals":
        return this.#calculator.notEquals(leftParam, rightParam);
      case "equals":
        return this.#calculator.equals(leftParam, rightParam);
      case "and":
        return this.#calculator.and(leftParam, rightParam);
      case "or":
        return this.#calculator.or(leftParam, rightParam);
      case "bit-and":
        return this.#calculator.bitAnd(leftParam, rightParam);
      case "bit-or":
        return this.#calculator.bitOr(leftParam, rightParam);
      case "bit-xor":
        return this.#calculator.bitXor(leftParam, rightParam);
      case "bit-left-shift":
        return this.#calculator.bitLeftShift(leftParam, rightParam);
      case "bit-right-shift":
        return this.#calculator.bitRightShift(leftParam, rightParam);
    }
  }

  override unary(expression: UnaryExpression): TValue {
    const param = this.#toOperatorArgument(expression.expression);
    switch (expression.operator) {
      case "not":
        return this.#calculator.not(param);
      case "bit-complement":
        return this.#calculator.bitComplement(param);
      case "negate":
        return this.#calculator.negate(param);
    }
  }

  override value(expression: ValueExpression): TValue {
    switch (expression.value.type) {
      case "list":
        return expression.value.items.map((item) =>
          this.logical(item, undefined),
        );
      case "constant":
        return this.#create(expression.value.value);
      case "parameter": {
        if (this.#params.has(expression.value.name))
          return this.#params.get(expression.value.name);

        if (this.#lazyParams.has(expression.value.name))
          return this.#lazyParams.get(expression.value.name)?.();

        throw new NCalcRuntimeError(EVALUATOR_ERROR_MESSAGE_NO_ARGUMENTS);
      }
    }
  }

  override function(expression: FunctionExpression): TValue {
    const args = expression.arguments.map((arg) =>
      this.#toOperatorArgument(arg),
    );

    const options = {
      functions: this.#functions,
      params: this.#params,
      lazyParams: this.#lazyParams,
      calculator: this.#calculator,
    };

    const fun = this.#functions.get(expression.name);
    if (fun !== undefined) {
      return fun(args, options);
    }

    throw new NCalcRuntimeError(EVALUATOR_ERROR_MESSAGE_METHOD_NOT_IMPLEMENTED);
  }

  override ternary(expression: TernaryExpression): TValue {
    const leftParam = this.#toOperatorArgument(expression.left);
    const middleParam = this.#toOperatorArgument(expression.middle);
    const rightParam = this.#toOperatorArgument(expression.right);

    return this.#calculator.ternary(leftParam, middleParam, rightParam);
  }

  #toOperatorArgument(expression: LogicalExpression): OperatorArgument<TValue> {
    return {
      evaluate: () => this.logical(expression),
      expression,
    };
  }

  #create({
    value,
    type,
  }: Extract<
    ValueExpression["value"],
    { type: "constant" }
  >["value"]): unknown {
    switch (type) {
      case "number":
        return Number(value);
      case "boolean": {
        if (value === "false") return false;
        if (value === "true") return true;
        throw new NCalcRuntimeError(
          EVALUATOR_ERROR_MESSAGE_INVALID_BOOLEAN_VALUE,
        );
      }
      case "string":
        return value;
      case "date":
        return new Date(value);
    }
  }
}
