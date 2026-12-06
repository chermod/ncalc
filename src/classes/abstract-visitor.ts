import type {
  BinaryExpression,
  FunctionExpression,
  LogicalExpression,
  TernaryExpression,
  UnaryExpression,
  ValueExpression,
} from "../types/expression";
import type { Visitor } from "../types/visitor";

export abstract class AbstractVisitor<
  TOut,
  TContext = unknown,
> implements Visitor<TOut, TContext> {
  logical(expression: LogicalExpression, context: TContext): TOut {
    switch (expression.type) {
      case "value":
        return this.value(expression, context);
      case "ternary":
        return this.ternary(expression, context);
      case "binary":
        return this.binary(expression, context);
      case "unary":
        return this.unary(expression, context);
      case "function":
        return this.function(expression, context);
    }
  }

  abstract ternary(expression: TernaryExpression, context: TContext): TOut;
  abstract binary(expression: BinaryExpression, context: TContext): TOut;
  abstract unary(expression: UnaryExpression, context: TContext): TOut;
  abstract value(expression: ValueExpression, context: TContext): TOut;
  abstract function(expression: FunctionExpression, context: TContext): TOut;
}
