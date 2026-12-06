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
  EVALUATOR_ERROR_MESSAGE_METHOD_NOT_IMPLEMENTED,
  EVALUATOR_ERROR_MESSAGE_INVALID_BOOLEAN_VALUE,
  evaluatorErrorMessageMissingParameter,
} from "./evaluator-default-messages";

export type LazyParameter = () => Value;

export type FunctionContext = {
  params: Map<string, Value>;
  lazyParams: Map<string, LazyParameter>;
  functions: Map<string, ExpressionFunction>;
  operators: Operators;
};

export type FunctionArgument = {
  expression: LogicalExpression;
  evaluate: () => unknown;
};

export type ExpressionFunction = (
  args: FunctionArgument[],
  options: FunctionContext,
) => Value;

export type EvaluatorOptions = {
  params: Map<string, Value>;
  lazyParams: Map<string, LazyParameter>;
  functions: Map<string, ExpressionFunction>;
  operators: Operators;
};

export class EvaluatorDefault extends AbstractVisitor<Value> {
  readonly #params: Map<string, Value>;
  readonly #lazyParams: Map<string, LazyParameter>;
  readonly #functions: Map<string, ExpressionFunction>;
  readonly #operators: Operators<Value>;

  constructor({
    params,
    lazyParams,
    functions,
    operators: calculator,
  }: EvaluatorOptions) {
    super();
    this.#params = params;
    this.#lazyParams = lazyParams;
    this.#functions = functions;
    this.#operators = calculator;
  }

  override binary(expression: BinaryExpression): Value {
    const leftParam = this.#toOperatorArgument(expression.left);
    const rightParam = this.#toOperatorArgument(expression.right);

    switch (expression.operator) {
      case "modulus":
        return this.#operators.modulus(leftParam, rightParam);
      case "exponentiation":
        return this.#operators.exponentiation(leftParam, rightParam);
      case "in":
        return this.#operators.in(leftParam, rightParam);
      case "not-in":
        return this.#operators.notIn(leftParam, rightParam);
      case "subtraction":
        return this.#operators.sub(leftParam, rightParam);
      case "addition":
        return this.#operators.add(leftParam, rightParam);
      case "multiplication":
        return this.#operators.mul(leftParam, rightParam);
      case "division":
        return this.#operators.div(leftParam, rightParam);
      case "greater-than":
        return this.#operators.greaterThan(leftParam, rightParam);
      case "less-than":
        return this.#operators.lessThan(leftParam, rightParam);
      case "greater-than-equal":
        return this.#operators.greaterThanOrEqual(leftParam, rightParam);
      case "less-than-equal":
        return this.#operators.lessThanEqual(leftParam, rightParam);
      case "not-equals":
        return this.#operators.notEquals(leftParam, rightParam);
      case "equals":
        return this.#operators.equals(leftParam, rightParam);
      case "and":
        return this.#operators.and(leftParam, rightParam);
      case "or":
        return this.#operators.or(leftParam, rightParam);
      case "bit-and":
        return this.#operators.bitAnd(leftParam, rightParam);
      case "bit-or":
        return this.#operators.bitOr(leftParam, rightParam);
      case "bit-xor":
        return this.#operators.bitXor(leftParam, rightParam);
      case "bit-left-shift":
        return this.#operators.bitLeftShift(leftParam, rightParam);
      case "bit-right-shift":
        return this.#operators.bitRightShift(leftParam, rightParam);
    }
  }

  override unary(expression: UnaryExpression): Value {
    const param = this.#toOperatorArgument(expression.expression);
    switch (expression.operator) {
      case "not":
        return this.#operators.not(param);
      case "bit-complement":
        return this.#operators.bitComplement(param);
      case "negate":
        return this.#operators.negate(param);
    }
  }

  override value(expression: ValueExpression): Value {
    switch (expression.value.type) {
      case "list":
        return expression.value.items.map((item) =>
          this.logical(item, undefined),
        );
      case "constant":
        return this.#create(expression.value.value);
      case "parameter": {
        if (this.#params.has(expression.value.name)) {
          return this.#params.get(expression.value.name) as Value;
        }

        if (this.#lazyParams.has(expression.value.name)) {
          const lazyParam = this.#lazyParams.get(
            expression.value.name,
          ) as LazyParameter;

          return lazyParam();
        }

        throw new NCalcRuntimeError(
          evaluatorErrorMessageMissingParameter(expression.value.name),
        );
      }
    }
  }

  override function(expression: FunctionExpression): Value {
    const args = expression.arguments.map((arg) =>
      this.#toOperatorArgument(arg),
    );

    const options: FunctionContext = {
      functions: this.#functions,
      params: this.#params,
      lazyParams: this.#lazyParams,
      operators: this.#operators,
    };

    const fun = this.#functions.get(expression.name);
    if (fun !== undefined) {
      return fun(args, options);
    }

    throw new NCalcRuntimeError(EVALUATOR_ERROR_MESSAGE_METHOD_NOT_IMPLEMENTED);
  }

  override ternary(expression: TernaryExpression): Value {
    const leftParam = this.#toOperatorArgument(expression.left);
    const middleParam = this.#toOperatorArgument(expression.middle);
    const rightParam = this.#toOperatorArgument(expression.right);

    return this.#operators.ternary(leftParam, middleParam, rightParam);
  }

  #toOperatorArgument(expression: LogicalExpression): OperatorArgument<Value> {
    return {
      evaluate: () => this.logical(expression, undefined),
      expression,
    };
  }

  #create({
    value,
    type,
  }: Extract<ValueExpression["value"], { type: "constant" }>["value"]) {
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
