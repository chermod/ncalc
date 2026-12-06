import type {
  BinaryExpression,
  FunctionExpression,
  LogicalExpression,
  TernaryExpression,
  UnaryExpression,
  ValueExpression,
} from "./expression";

export interface Visitor<TOut, TContext> {
  logical(expression: LogicalExpression, context: TContext): TOut;
  ternary(expression: TernaryExpression, context: TContext): TOut;
  binary(expression: BinaryExpression, context: TContext): TOut;
  unary(expression: UnaryExpression, context: TContext): TOut;
  value(expression: ValueExpression, context: TContext): TOut;
  function(expression: FunctionExpression, context: TContext): TOut;
}
