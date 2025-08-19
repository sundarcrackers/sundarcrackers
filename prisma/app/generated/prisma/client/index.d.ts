
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Productcategory
 * 
 */
export type Productcategory = $Result.DefaultSelection<Prisma.$ProductcategoryPayload>
/**
 * Model WholesaleProductList
 * 
 */
export type WholesaleProductList = $Result.DefaultSelection<Prisma.$WholesaleProductListPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Productcategories
 * const productcategories = await prisma.productcategory.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Productcategories
   * const productcategories = await prisma.productcategory.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.productcategory`: Exposes CRUD operations for the **Productcategory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Productcategories
    * const productcategories = await prisma.productcategory.findMany()
    * ```
    */
  get productcategory(): Prisma.ProductcategoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wholesaleProductList`: Exposes CRUD operations for the **WholesaleProductList** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WholesaleProductLists
    * const wholesaleProductLists = await prisma.wholesaleProductList.findMany()
    * ```
    */
  get wholesaleProductList(): Prisma.WholesaleProductListDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.11.0
   * Query Engine version: 9c30299f5a0ea26a96790e13f796dc6094db3173
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Productcategory: 'Productcategory',
    WholesaleProductList: 'WholesaleProductList'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "productcategory" | "wholesaleProductList"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Productcategory: {
        payload: Prisma.$ProductcategoryPayload<ExtArgs>
        fields: Prisma.ProductcategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductcategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductcategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload>
          }
          findFirst: {
            args: Prisma.ProductcategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductcategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload>
          }
          findMany: {
            args: Prisma.ProductcategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload>[]
          }
          create: {
            args: Prisma.ProductcategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload>
          }
          createMany: {
            args: Prisma.ProductcategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductcategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload>[]
          }
          delete: {
            args: Prisma.ProductcategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload>
          }
          update: {
            args: Prisma.ProductcategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload>
          }
          deleteMany: {
            args: Prisma.ProductcategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductcategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductcategoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload>[]
          }
          upsert: {
            args: Prisma.ProductcategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductcategoryPayload>
          }
          aggregate: {
            args: Prisma.ProductcategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductcategory>
          }
          groupBy: {
            args: Prisma.ProductcategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductcategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductcategoryCountArgs<ExtArgs>
            result: $Utils.Optional<ProductcategoryCountAggregateOutputType> | number
          }
        }
      }
      WholesaleProductList: {
        payload: Prisma.$WholesaleProductListPayload<ExtArgs>
        fields: Prisma.WholesaleProductListFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WholesaleProductListFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WholesaleProductListFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload>
          }
          findFirst: {
            args: Prisma.WholesaleProductListFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WholesaleProductListFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload>
          }
          findMany: {
            args: Prisma.WholesaleProductListFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload>[]
          }
          create: {
            args: Prisma.WholesaleProductListCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload>
          }
          createMany: {
            args: Prisma.WholesaleProductListCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WholesaleProductListCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload>[]
          }
          delete: {
            args: Prisma.WholesaleProductListDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload>
          }
          update: {
            args: Prisma.WholesaleProductListUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload>
          }
          deleteMany: {
            args: Prisma.WholesaleProductListDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WholesaleProductListUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WholesaleProductListUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload>[]
          }
          upsert: {
            args: Prisma.WholesaleProductListUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WholesaleProductListPayload>
          }
          aggregate: {
            args: Prisma.WholesaleProductListAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWholesaleProductList>
          }
          groupBy: {
            args: Prisma.WholesaleProductListGroupByArgs<ExtArgs>
            result: $Utils.Optional<WholesaleProductListGroupByOutputType>[]
          }
          count: {
            args: Prisma.WholesaleProductListCountArgs<ExtArgs>
            result: $Utils.Optional<WholesaleProductListCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    productcategory?: ProductcategoryOmit
    wholesaleProductList?: WholesaleProductListOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */



  /**
   * Models
   */

  /**
   * Model Productcategory
   */

  export type AggregateProductcategory = {
    _count: ProductcategoryCountAggregateOutputType | null
    _avg: ProductcategoryAvgAggregateOutputType | null
    _sum: ProductcategorySumAggregateOutputType | null
    _min: ProductcategoryMinAggregateOutputType | null
    _max: ProductcategoryMaxAggregateOutputType | null
  }

  export type ProductcategoryAvgAggregateOutputType = {
    id: number | null
    order: number | null
  }

  export type ProductcategorySumAggregateOutputType = {
    id: number | null
    order: number | null
  }

  export type ProductcategoryMinAggregateOutputType = {
    id: number | null
    category: string | null
    order: number | null
  }

  export type ProductcategoryMaxAggregateOutputType = {
    id: number | null
    category: string | null
    order: number | null
  }

  export type ProductcategoryCountAggregateOutputType = {
    id: number
    category: number
    order: number
    _all: number
  }


  export type ProductcategoryAvgAggregateInputType = {
    id?: true
    order?: true
  }

  export type ProductcategorySumAggregateInputType = {
    id?: true
    order?: true
  }

  export type ProductcategoryMinAggregateInputType = {
    id?: true
    category?: true
    order?: true
  }

  export type ProductcategoryMaxAggregateInputType = {
    id?: true
    category?: true
    order?: true
  }

  export type ProductcategoryCountAggregateInputType = {
    id?: true
    category?: true
    order?: true
    _all?: true
  }

  export type ProductcategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Productcategory to aggregate.
     */
    where?: ProductcategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Productcategories to fetch.
     */
    orderBy?: ProductcategoryOrderByWithRelationInput | ProductcategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductcategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Productcategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Productcategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Productcategories
    **/
    _count?: true | ProductcategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductcategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductcategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductcategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductcategoryMaxAggregateInputType
  }

  export type GetProductcategoryAggregateType<T extends ProductcategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateProductcategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductcategory[P]>
      : GetScalarType<T[P], AggregateProductcategory[P]>
  }




  export type ProductcategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductcategoryWhereInput
    orderBy?: ProductcategoryOrderByWithAggregationInput | ProductcategoryOrderByWithAggregationInput[]
    by: ProductcategoryScalarFieldEnum[] | ProductcategoryScalarFieldEnum
    having?: ProductcategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductcategoryCountAggregateInputType | true
    _avg?: ProductcategoryAvgAggregateInputType
    _sum?: ProductcategorySumAggregateInputType
    _min?: ProductcategoryMinAggregateInputType
    _max?: ProductcategoryMaxAggregateInputType
  }

  export type ProductcategoryGroupByOutputType = {
    id: number
    category: string
    order: number
    _count: ProductcategoryCountAggregateOutputType | null
    _avg: ProductcategoryAvgAggregateOutputType | null
    _sum: ProductcategorySumAggregateOutputType | null
    _min: ProductcategoryMinAggregateOutputType | null
    _max: ProductcategoryMaxAggregateOutputType | null
  }

  type GetProductcategoryGroupByPayload<T extends ProductcategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductcategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductcategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductcategoryGroupByOutputType[P]>
            : GetScalarType<T[P], ProductcategoryGroupByOutputType[P]>
        }
      >
    >


  export type ProductcategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    category?: boolean
    order?: boolean
  }, ExtArgs["result"]["productcategory"]>

  export type ProductcategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    category?: boolean
    order?: boolean
  }, ExtArgs["result"]["productcategory"]>

  export type ProductcategorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    category?: boolean
    order?: boolean
  }, ExtArgs["result"]["productcategory"]>

  export type ProductcategorySelectScalar = {
    id?: boolean
    category?: boolean
    order?: boolean
  }

  export type ProductcategoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "category" | "order", ExtArgs["result"]["productcategory"]>

  export type $ProductcategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Productcategory"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      category: string
      order: number
    }, ExtArgs["result"]["productcategory"]>
    composites: {}
  }

  type ProductcategoryGetPayload<S extends boolean | null | undefined | ProductcategoryDefaultArgs> = $Result.GetResult<Prisma.$ProductcategoryPayload, S>

  type ProductcategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductcategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductcategoryCountAggregateInputType | true
    }

  export interface ProductcategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Productcategory'], meta: { name: 'Productcategory' } }
    /**
     * Find zero or one Productcategory that matches the filter.
     * @param {ProductcategoryFindUniqueArgs} args - Arguments to find a Productcategory
     * @example
     * // Get one Productcategory
     * const productcategory = await prisma.productcategory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductcategoryFindUniqueArgs>(args: SelectSubset<T, ProductcategoryFindUniqueArgs<ExtArgs>>): Prisma__ProductcategoryClient<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Productcategory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductcategoryFindUniqueOrThrowArgs} args - Arguments to find a Productcategory
     * @example
     * // Get one Productcategory
     * const productcategory = await prisma.productcategory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductcategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductcategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductcategoryClient<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Productcategory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductcategoryFindFirstArgs} args - Arguments to find a Productcategory
     * @example
     * // Get one Productcategory
     * const productcategory = await prisma.productcategory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductcategoryFindFirstArgs>(args?: SelectSubset<T, ProductcategoryFindFirstArgs<ExtArgs>>): Prisma__ProductcategoryClient<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Productcategory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductcategoryFindFirstOrThrowArgs} args - Arguments to find a Productcategory
     * @example
     * // Get one Productcategory
     * const productcategory = await prisma.productcategory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductcategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductcategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductcategoryClient<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Productcategories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductcategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Productcategories
     * const productcategories = await prisma.productcategory.findMany()
     * 
     * // Get first 10 Productcategories
     * const productcategories = await prisma.productcategory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productcategoryWithIdOnly = await prisma.productcategory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductcategoryFindManyArgs>(args?: SelectSubset<T, ProductcategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Productcategory.
     * @param {ProductcategoryCreateArgs} args - Arguments to create a Productcategory.
     * @example
     * // Create one Productcategory
     * const Productcategory = await prisma.productcategory.create({
     *   data: {
     *     // ... data to create a Productcategory
     *   }
     * })
     * 
     */
    create<T extends ProductcategoryCreateArgs>(args: SelectSubset<T, ProductcategoryCreateArgs<ExtArgs>>): Prisma__ProductcategoryClient<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Productcategories.
     * @param {ProductcategoryCreateManyArgs} args - Arguments to create many Productcategories.
     * @example
     * // Create many Productcategories
     * const productcategory = await prisma.productcategory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductcategoryCreateManyArgs>(args?: SelectSubset<T, ProductcategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Productcategories and returns the data saved in the database.
     * @param {ProductcategoryCreateManyAndReturnArgs} args - Arguments to create many Productcategories.
     * @example
     * // Create many Productcategories
     * const productcategory = await prisma.productcategory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Productcategories and only return the `id`
     * const productcategoryWithIdOnly = await prisma.productcategory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductcategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductcategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Productcategory.
     * @param {ProductcategoryDeleteArgs} args - Arguments to delete one Productcategory.
     * @example
     * // Delete one Productcategory
     * const Productcategory = await prisma.productcategory.delete({
     *   where: {
     *     // ... filter to delete one Productcategory
     *   }
     * })
     * 
     */
    delete<T extends ProductcategoryDeleteArgs>(args: SelectSubset<T, ProductcategoryDeleteArgs<ExtArgs>>): Prisma__ProductcategoryClient<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Productcategory.
     * @param {ProductcategoryUpdateArgs} args - Arguments to update one Productcategory.
     * @example
     * // Update one Productcategory
     * const productcategory = await prisma.productcategory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductcategoryUpdateArgs>(args: SelectSubset<T, ProductcategoryUpdateArgs<ExtArgs>>): Prisma__ProductcategoryClient<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Productcategories.
     * @param {ProductcategoryDeleteManyArgs} args - Arguments to filter Productcategories to delete.
     * @example
     * // Delete a few Productcategories
     * const { count } = await prisma.productcategory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductcategoryDeleteManyArgs>(args?: SelectSubset<T, ProductcategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Productcategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductcategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Productcategories
     * const productcategory = await prisma.productcategory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductcategoryUpdateManyArgs>(args: SelectSubset<T, ProductcategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Productcategories and returns the data updated in the database.
     * @param {ProductcategoryUpdateManyAndReturnArgs} args - Arguments to update many Productcategories.
     * @example
     * // Update many Productcategories
     * const productcategory = await prisma.productcategory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Productcategories and only return the `id`
     * const productcategoryWithIdOnly = await prisma.productcategory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductcategoryUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductcategoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Productcategory.
     * @param {ProductcategoryUpsertArgs} args - Arguments to update or create a Productcategory.
     * @example
     * // Update or create a Productcategory
     * const productcategory = await prisma.productcategory.upsert({
     *   create: {
     *     // ... data to create a Productcategory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Productcategory we want to update
     *   }
     * })
     */
    upsert<T extends ProductcategoryUpsertArgs>(args: SelectSubset<T, ProductcategoryUpsertArgs<ExtArgs>>): Prisma__ProductcategoryClient<$Result.GetResult<Prisma.$ProductcategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Productcategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductcategoryCountArgs} args - Arguments to filter Productcategories to count.
     * @example
     * // Count the number of Productcategories
     * const count = await prisma.productcategory.count({
     *   where: {
     *     // ... the filter for the Productcategories we want to count
     *   }
     * })
    **/
    count<T extends ProductcategoryCountArgs>(
      args?: Subset<T, ProductcategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductcategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Productcategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductcategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductcategoryAggregateArgs>(args: Subset<T, ProductcategoryAggregateArgs>): Prisma.PrismaPromise<GetProductcategoryAggregateType<T>>

    /**
     * Group by Productcategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductcategoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductcategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductcategoryGroupByArgs['orderBy'] }
        : { orderBy?: ProductcategoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductcategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductcategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Productcategory model
   */
  readonly fields: ProductcategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Productcategory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductcategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Productcategory model
   */
  interface ProductcategoryFieldRefs {
    readonly id: FieldRef<"Productcategory", 'Int'>
    readonly category: FieldRef<"Productcategory", 'String'>
    readonly order: FieldRef<"Productcategory", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Productcategory findUnique
   */
  export type ProductcategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * Filter, which Productcategory to fetch.
     */
    where: ProductcategoryWhereUniqueInput
  }

  /**
   * Productcategory findUniqueOrThrow
   */
  export type ProductcategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * Filter, which Productcategory to fetch.
     */
    where: ProductcategoryWhereUniqueInput
  }

  /**
   * Productcategory findFirst
   */
  export type ProductcategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * Filter, which Productcategory to fetch.
     */
    where?: ProductcategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Productcategories to fetch.
     */
    orderBy?: ProductcategoryOrderByWithRelationInput | ProductcategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Productcategories.
     */
    cursor?: ProductcategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Productcategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Productcategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Productcategories.
     */
    distinct?: ProductcategoryScalarFieldEnum | ProductcategoryScalarFieldEnum[]
  }

  /**
   * Productcategory findFirstOrThrow
   */
  export type ProductcategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * Filter, which Productcategory to fetch.
     */
    where?: ProductcategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Productcategories to fetch.
     */
    orderBy?: ProductcategoryOrderByWithRelationInput | ProductcategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Productcategories.
     */
    cursor?: ProductcategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Productcategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Productcategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Productcategories.
     */
    distinct?: ProductcategoryScalarFieldEnum | ProductcategoryScalarFieldEnum[]
  }

  /**
   * Productcategory findMany
   */
  export type ProductcategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * Filter, which Productcategories to fetch.
     */
    where?: ProductcategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Productcategories to fetch.
     */
    orderBy?: ProductcategoryOrderByWithRelationInput | ProductcategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Productcategories.
     */
    cursor?: ProductcategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Productcategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Productcategories.
     */
    skip?: number
    distinct?: ProductcategoryScalarFieldEnum | ProductcategoryScalarFieldEnum[]
  }

  /**
   * Productcategory create
   */
  export type ProductcategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * The data needed to create a Productcategory.
     */
    data: XOR<ProductcategoryCreateInput, ProductcategoryUncheckedCreateInput>
  }

  /**
   * Productcategory createMany
   */
  export type ProductcategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Productcategories.
     */
    data: ProductcategoryCreateManyInput | ProductcategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Productcategory createManyAndReturn
   */
  export type ProductcategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * The data used to create many Productcategories.
     */
    data: ProductcategoryCreateManyInput | ProductcategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Productcategory update
   */
  export type ProductcategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * The data needed to update a Productcategory.
     */
    data: XOR<ProductcategoryUpdateInput, ProductcategoryUncheckedUpdateInput>
    /**
     * Choose, which Productcategory to update.
     */
    where: ProductcategoryWhereUniqueInput
  }

  /**
   * Productcategory updateMany
   */
  export type ProductcategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Productcategories.
     */
    data: XOR<ProductcategoryUpdateManyMutationInput, ProductcategoryUncheckedUpdateManyInput>
    /**
     * Filter which Productcategories to update
     */
    where?: ProductcategoryWhereInput
    /**
     * Limit how many Productcategories to update.
     */
    limit?: number
  }

  /**
   * Productcategory updateManyAndReturn
   */
  export type ProductcategoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * The data used to update Productcategories.
     */
    data: XOR<ProductcategoryUpdateManyMutationInput, ProductcategoryUncheckedUpdateManyInput>
    /**
     * Filter which Productcategories to update
     */
    where?: ProductcategoryWhereInput
    /**
     * Limit how many Productcategories to update.
     */
    limit?: number
  }

  /**
   * Productcategory upsert
   */
  export type ProductcategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * The filter to search for the Productcategory to update in case it exists.
     */
    where: ProductcategoryWhereUniqueInput
    /**
     * In case the Productcategory found by the `where` argument doesn't exist, create a new Productcategory with this data.
     */
    create: XOR<ProductcategoryCreateInput, ProductcategoryUncheckedCreateInput>
    /**
     * In case the Productcategory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductcategoryUpdateInput, ProductcategoryUncheckedUpdateInput>
  }

  /**
   * Productcategory delete
   */
  export type ProductcategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
    /**
     * Filter which Productcategory to delete.
     */
    where: ProductcategoryWhereUniqueInput
  }

  /**
   * Productcategory deleteMany
   */
  export type ProductcategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Productcategories to delete
     */
    where?: ProductcategoryWhereInput
    /**
     * Limit how many Productcategories to delete.
     */
    limit?: number
  }

  /**
   * Productcategory without action
   */
  export type ProductcategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Productcategory
     */
    select?: ProductcategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Productcategory
     */
    omit?: ProductcategoryOmit<ExtArgs> | null
  }


  /**
   * Model WholesaleProductList
   */

  export type AggregateWholesaleProductList = {
    _count: WholesaleProductListCountAggregateOutputType | null
    _avg: WholesaleProductListAvgAggregateOutputType | null
    _sum: WholesaleProductListSumAggregateOutputType | null
    _min: WholesaleProductListMinAggregateOutputType | null
    _max: WholesaleProductListMaxAggregateOutputType | null
  }

  export type WholesaleProductListAvgAggregateOutputType = {
    id: number | null
    quantity: number | null
    productCount: number | null
  }

  export type WholesaleProductListSumAggregateOutputType = {
    id: number | null
    quantity: number | null
    productCount: number | null
  }

  export type WholesaleProductListMinAggregateOutputType = {
    id: number | null
    productname: string | null
    productname_ta: string | null
    productPrice: string | null
    productDiscountPrice: string | null
    quantity: number | null
    category: string | null
    packagingType: string | null
    productCount: number | null
    createDate: string | null
    isactive: boolean | null
  }

  export type WholesaleProductListMaxAggregateOutputType = {
    id: number | null
    productname: string | null
    productname_ta: string | null
    productPrice: string | null
    productDiscountPrice: string | null
    quantity: number | null
    category: string | null
    packagingType: string | null
    productCount: number | null
    createDate: string | null
    isactive: boolean | null
  }

  export type WholesaleProductListCountAggregateOutputType = {
    id: number
    productname: number
    productname_ta: number
    productPrice: number
    productDiscountPrice: number
    quantity: number
    category: number
    packagingType: number
    productCount: number
    createDate: number
    isactive: number
    _all: number
  }


  export type WholesaleProductListAvgAggregateInputType = {
    id?: true
    quantity?: true
    productCount?: true
  }

  export type WholesaleProductListSumAggregateInputType = {
    id?: true
    quantity?: true
    productCount?: true
  }

  export type WholesaleProductListMinAggregateInputType = {
    id?: true
    productname?: true
    productname_ta?: true
    productPrice?: true
    productDiscountPrice?: true
    quantity?: true
    category?: true
    packagingType?: true
    productCount?: true
    createDate?: true
    isactive?: true
  }

  export type WholesaleProductListMaxAggregateInputType = {
    id?: true
    productname?: true
    productname_ta?: true
    productPrice?: true
    productDiscountPrice?: true
    quantity?: true
    category?: true
    packagingType?: true
    productCount?: true
    createDate?: true
    isactive?: true
  }

  export type WholesaleProductListCountAggregateInputType = {
    id?: true
    productname?: true
    productname_ta?: true
    productPrice?: true
    productDiscountPrice?: true
    quantity?: true
    category?: true
    packagingType?: true
    productCount?: true
    createDate?: true
    isactive?: true
    _all?: true
  }

  export type WholesaleProductListAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WholesaleProductList to aggregate.
     */
    where?: WholesaleProductListWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WholesaleProductLists to fetch.
     */
    orderBy?: WholesaleProductListOrderByWithRelationInput | WholesaleProductListOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WholesaleProductListWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WholesaleProductLists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WholesaleProductLists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WholesaleProductLists
    **/
    _count?: true | WholesaleProductListCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WholesaleProductListAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WholesaleProductListSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WholesaleProductListMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WholesaleProductListMaxAggregateInputType
  }

  export type GetWholesaleProductListAggregateType<T extends WholesaleProductListAggregateArgs> = {
        [P in keyof T & keyof AggregateWholesaleProductList]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWholesaleProductList[P]>
      : GetScalarType<T[P], AggregateWholesaleProductList[P]>
  }




  export type WholesaleProductListGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WholesaleProductListWhereInput
    orderBy?: WholesaleProductListOrderByWithAggregationInput | WholesaleProductListOrderByWithAggregationInput[]
    by: WholesaleProductListScalarFieldEnum[] | WholesaleProductListScalarFieldEnum
    having?: WholesaleProductListScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WholesaleProductListCountAggregateInputType | true
    _avg?: WholesaleProductListAvgAggregateInputType
    _sum?: WholesaleProductListSumAggregateInputType
    _min?: WholesaleProductListMinAggregateInputType
    _max?: WholesaleProductListMaxAggregateInputType
  }

  export type WholesaleProductListGroupByOutputType = {
    id: number
    productname: string
    productname_ta: string | null
    productPrice: string | null
    productDiscountPrice: string | null
    quantity: number
    category: string
    packagingType: string | null
    productCount: number | null
    createDate: string | null
    isactive: boolean
    _count: WholesaleProductListCountAggregateOutputType | null
    _avg: WholesaleProductListAvgAggregateOutputType | null
    _sum: WholesaleProductListSumAggregateOutputType | null
    _min: WholesaleProductListMinAggregateOutputType | null
    _max: WholesaleProductListMaxAggregateOutputType | null
  }

  type GetWholesaleProductListGroupByPayload<T extends WholesaleProductListGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WholesaleProductListGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WholesaleProductListGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WholesaleProductListGroupByOutputType[P]>
            : GetScalarType<T[P], WholesaleProductListGroupByOutputType[P]>
        }
      >
    >


  export type WholesaleProductListSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productname?: boolean
    productname_ta?: boolean
    productPrice?: boolean
    productDiscountPrice?: boolean
    quantity?: boolean
    category?: boolean
    packagingType?: boolean
    productCount?: boolean
    createDate?: boolean
    isactive?: boolean
  }, ExtArgs["result"]["wholesaleProductList"]>

  export type WholesaleProductListSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productname?: boolean
    productname_ta?: boolean
    productPrice?: boolean
    productDiscountPrice?: boolean
    quantity?: boolean
    category?: boolean
    packagingType?: boolean
    productCount?: boolean
    createDate?: boolean
    isactive?: boolean
  }, ExtArgs["result"]["wholesaleProductList"]>

  export type WholesaleProductListSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productname?: boolean
    productname_ta?: boolean
    productPrice?: boolean
    productDiscountPrice?: boolean
    quantity?: boolean
    category?: boolean
    packagingType?: boolean
    productCount?: boolean
    createDate?: boolean
    isactive?: boolean
  }, ExtArgs["result"]["wholesaleProductList"]>

  export type WholesaleProductListSelectScalar = {
    id?: boolean
    productname?: boolean
    productname_ta?: boolean
    productPrice?: boolean
    productDiscountPrice?: boolean
    quantity?: boolean
    category?: boolean
    packagingType?: boolean
    productCount?: boolean
    createDate?: boolean
    isactive?: boolean
  }

  export type WholesaleProductListOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productname" | "productname_ta" | "productPrice" | "productDiscountPrice" | "quantity" | "category" | "packagingType" | "productCount" | "createDate" | "isactive", ExtArgs["result"]["wholesaleProductList"]>

  export type $WholesaleProductListPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WholesaleProductList"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      productname: string
      productname_ta: string | null
      productPrice: string | null
      productDiscountPrice: string | null
      quantity: number
      category: string
      packagingType: string | null
      productCount: number | null
      createDate: string | null
      isactive: boolean
    }, ExtArgs["result"]["wholesaleProductList"]>
    composites: {}
  }

  type WholesaleProductListGetPayload<S extends boolean | null | undefined | WholesaleProductListDefaultArgs> = $Result.GetResult<Prisma.$WholesaleProductListPayload, S>

  type WholesaleProductListCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WholesaleProductListFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WholesaleProductListCountAggregateInputType | true
    }

  export interface WholesaleProductListDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WholesaleProductList'], meta: { name: 'WholesaleProductList' } }
    /**
     * Find zero or one WholesaleProductList that matches the filter.
     * @param {WholesaleProductListFindUniqueArgs} args - Arguments to find a WholesaleProductList
     * @example
     * // Get one WholesaleProductList
     * const wholesaleProductList = await prisma.wholesaleProductList.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WholesaleProductListFindUniqueArgs>(args: SelectSubset<T, WholesaleProductListFindUniqueArgs<ExtArgs>>): Prisma__WholesaleProductListClient<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WholesaleProductList that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WholesaleProductListFindUniqueOrThrowArgs} args - Arguments to find a WholesaleProductList
     * @example
     * // Get one WholesaleProductList
     * const wholesaleProductList = await prisma.wholesaleProductList.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WholesaleProductListFindUniqueOrThrowArgs>(args: SelectSubset<T, WholesaleProductListFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WholesaleProductListClient<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WholesaleProductList that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WholesaleProductListFindFirstArgs} args - Arguments to find a WholesaleProductList
     * @example
     * // Get one WholesaleProductList
     * const wholesaleProductList = await prisma.wholesaleProductList.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WholesaleProductListFindFirstArgs>(args?: SelectSubset<T, WholesaleProductListFindFirstArgs<ExtArgs>>): Prisma__WholesaleProductListClient<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WholesaleProductList that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WholesaleProductListFindFirstOrThrowArgs} args - Arguments to find a WholesaleProductList
     * @example
     * // Get one WholesaleProductList
     * const wholesaleProductList = await prisma.wholesaleProductList.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WholesaleProductListFindFirstOrThrowArgs>(args?: SelectSubset<T, WholesaleProductListFindFirstOrThrowArgs<ExtArgs>>): Prisma__WholesaleProductListClient<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WholesaleProductLists that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WholesaleProductListFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WholesaleProductLists
     * const wholesaleProductLists = await prisma.wholesaleProductList.findMany()
     * 
     * // Get first 10 WholesaleProductLists
     * const wholesaleProductLists = await prisma.wholesaleProductList.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wholesaleProductListWithIdOnly = await prisma.wholesaleProductList.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WholesaleProductListFindManyArgs>(args?: SelectSubset<T, WholesaleProductListFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WholesaleProductList.
     * @param {WholesaleProductListCreateArgs} args - Arguments to create a WholesaleProductList.
     * @example
     * // Create one WholesaleProductList
     * const WholesaleProductList = await prisma.wholesaleProductList.create({
     *   data: {
     *     // ... data to create a WholesaleProductList
     *   }
     * })
     * 
     */
    create<T extends WholesaleProductListCreateArgs>(args: SelectSubset<T, WholesaleProductListCreateArgs<ExtArgs>>): Prisma__WholesaleProductListClient<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WholesaleProductLists.
     * @param {WholesaleProductListCreateManyArgs} args - Arguments to create many WholesaleProductLists.
     * @example
     * // Create many WholesaleProductLists
     * const wholesaleProductList = await prisma.wholesaleProductList.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WholesaleProductListCreateManyArgs>(args?: SelectSubset<T, WholesaleProductListCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WholesaleProductLists and returns the data saved in the database.
     * @param {WholesaleProductListCreateManyAndReturnArgs} args - Arguments to create many WholesaleProductLists.
     * @example
     * // Create many WholesaleProductLists
     * const wholesaleProductList = await prisma.wholesaleProductList.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WholesaleProductLists and only return the `id`
     * const wholesaleProductListWithIdOnly = await prisma.wholesaleProductList.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WholesaleProductListCreateManyAndReturnArgs>(args?: SelectSubset<T, WholesaleProductListCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WholesaleProductList.
     * @param {WholesaleProductListDeleteArgs} args - Arguments to delete one WholesaleProductList.
     * @example
     * // Delete one WholesaleProductList
     * const WholesaleProductList = await prisma.wholesaleProductList.delete({
     *   where: {
     *     // ... filter to delete one WholesaleProductList
     *   }
     * })
     * 
     */
    delete<T extends WholesaleProductListDeleteArgs>(args: SelectSubset<T, WholesaleProductListDeleteArgs<ExtArgs>>): Prisma__WholesaleProductListClient<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WholesaleProductList.
     * @param {WholesaleProductListUpdateArgs} args - Arguments to update one WholesaleProductList.
     * @example
     * // Update one WholesaleProductList
     * const wholesaleProductList = await prisma.wholesaleProductList.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WholesaleProductListUpdateArgs>(args: SelectSubset<T, WholesaleProductListUpdateArgs<ExtArgs>>): Prisma__WholesaleProductListClient<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WholesaleProductLists.
     * @param {WholesaleProductListDeleteManyArgs} args - Arguments to filter WholesaleProductLists to delete.
     * @example
     * // Delete a few WholesaleProductLists
     * const { count } = await prisma.wholesaleProductList.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WholesaleProductListDeleteManyArgs>(args?: SelectSubset<T, WholesaleProductListDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WholesaleProductLists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WholesaleProductListUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WholesaleProductLists
     * const wholesaleProductList = await prisma.wholesaleProductList.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WholesaleProductListUpdateManyArgs>(args: SelectSubset<T, WholesaleProductListUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WholesaleProductLists and returns the data updated in the database.
     * @param {WholesaleProductListUpdateManyAndReturnArgs} args - Arguments to update many WholesaleProductLists.
     * @example
     * // Update many WholesaleProductLists
     * const wholesaleProductList = await prisma.wholesaleProductList.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WholesaleProductLists and only return the `id`
     * const wholesaleProductListWithIdOnly = await prisma.wholesaleProductList.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WholesaleProductListUpdateManyAndReturnArgs>(args: SelectSubset<T, WholesaleProductListUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WholesaleProductList.
     * @param {WholesaleProductListUpsertArgs} args - Arguments to update or create a WholesaleProductList.
     * @example
     * // Update or create a WholesaleProductList
     * const wholesaleProductList = await prisma.wholesaleProductList.upsert({
     *   create: {
     *     // ... data to create a WholesaleProductList
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WholesaleProductList we want to update
     *   }
     * })
     */
    upsert<T extends WholesaleProductListUpsertArgs>(args: SelectSubset<T, WholesaleProductListUpsertArgs<ExtArgs>>): Prisma__WholesaleProductListClient<$Result.GetResult<Prisma.$WholesaleProductListPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WholesaleProductLists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WholesaleProductListCountArgs} args - Arguments to filter WholesaleProductLists to count.
     * @example
     * // Count the number of WholesaleProductLists
     * const count = await prisma.wholesaleProductList.count({
     *   where: {
     *     // ... the filter for the WholesaleProductLists we want to count
     *   }
     * })
    **/
    count<T extends WholesaleProductListCountArgs>(
      args?: Subset<T, WholesaleProductListCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WholesaleProductListCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WholesaleProductList.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WholesaleProductListAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WholesaleProductListAggregateArgs>(args: Subset<T, WholesaleProductListAggregateArgs>): Prisma.PrismaPromise<GetWholesaleProductListAggregateType<T>>

    /**
     * Group by WholesaleProductList.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WholesaleProductListGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WholesaleProductListGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WholesaleProductListGroupByArgs['orderBy'] }
        : { orderBy?: WholesaleProductListGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WholesaleProductListGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWholesaleProductListGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WholesaleProductList model
   */
  readonly fields: WholesaleProductListFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WholesaleProductList.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WholesaleProductListClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WholesaleProductList model
   */
  interface WholesaleProductListFieldRefs {
    readonly id: FieldRef<"WholesaleProductList", 'Int'>
    readonly productname: FieldRef<"WholesaleProductList", 'String'>
    readonly productname_ta: FieldRef<"WholesaleProductList", 'String'>
    readonly productPrice: FieldRef<"WholesaleProductList", 'String'>
    readonly productDiscountPrice: FieldRef<"WholesaleProductList", 'String'>
    readonly quantity: FieldRef<"WholesaleProductList", 'Int'>
    readonly category: FieldRef<"WholesaleProductList", 'String'>
    readonly packagingType: FieldRef<"WholesaleProductList", 'String'>
    readonly productCount: FieldRef<"WholesaleProductList", 'Int'>
    readonly createDate: FieldRef<"WholesaleProductList", 'String'>
    readonly isactive: FieldRef<"WholesaleProductList", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * WholesaleProductList findUnique
   */
  export type WholesaleProductListFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * Filter, which WholesaleProductList to fetch.
     */
    where: WholesaleProductListWhereUniqueInput
  }

  /**
   * WholesaleProductList findUniqueOrThrow
   */
  export type WholesaleProductListFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * Filter, which WholesaleProductList to fetch.
     */
    where: WholesaleProductListWhereUniqueInput
  }

  /**
   * WholesaleProductList findFirst
   */
  export type WholesaleProductListFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * Filter, which WholesaleProductList to fetch.
     */
    where?: WholesaleProductListWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WholesaleProductLists to fetch.
     */
    orderBy?: WholesaleProductListOrderByWithRelationInput | WholesaleProductListOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WholesaleProductLists.
     */
    cursor?: WholesaleProductListWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WholesaleProductLists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WholesaleProductLists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WholesaleProductLists.
     */
    distinct?: WholesaleProductListScalarFieldEnum | WholesaleProductListScalarFieldEnum[]
  }

  /**
   * WholesaleProductList findFirstOrThrow
   */
  export type WholesaleProductListFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * Filter, which WholesaleProductList to fetch.
     */
    where?: WholesaleProductListWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WholesaleProductLists to fetch.
     */
    orderBy?: WholesaleProductListOrderByWithRelationInput | WholesaleProductListOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WholesaleProductLists.
     */
    cursor?: WholesaleProductListWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WholesaleProductLists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WholesaleProductLists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WholesaleProductLists.
     */
    distinct?: WholesaleProductListScalarFieldEnum | WholesaleProductListScalarFieldEnum[]
  }

  /**
   * WholesaleProductList findMany
   */
  export type WholesaleProductListFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * Filter, which WholesaleProductLists to fetch.
     */
    where?: WholesaleProductListWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WholesaleProductLists to fetch.
     */
    orderBy?: WholesaleProductListOrderByWithRelationInput | WholesaleProductListOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WholesaleProductLists.
     */
    cursor?: WholesaleProductListWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WholesaleProductLists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WholesaleProductLists.
     */
    skip?: number
    distinct?: WholesaleProductListScalarFieldEnum | WholesaleProductListScalarFieldEnum[]
  }

  /**
   * WholesaleProductList create
   */
  export type WholesaleProductListCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * The data needed to create a WholesaleProductList.
     */
    data: XOR<WholesaleProductListCreateInput, WholesaleProductListUncheckedCreateInput>
  }

  /**
   * WholesaleProductList createMany
   */
  export type WholesaleProductListCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WholesaleProductLists.
     */
    data: WholesaleProductListCreateManyInput | WholesaleProductListCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WholesaleProductList createManyAndReturn
   */
  export type WholesaleProductListCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * The data used to create many WholesaleProductLists.
     */
    data: WholesaleProductListCreateManyInput | WholesaleProductListCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WholesaleProductList update
   */
  export type WholesaleProductListUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * The data needed to update a WholesaleProductList.
     */
    data: XOR<WholesaleProductListUpdateInput, WholesaleProductListUncheckedUpdateInput>
    /**
     * Choose, which WholesaleProductList to update.
     */
    where: WholesaleProductListWhereUniqueInput
  }

  /**
   * WholesaleProductList updateMany
   */
  export type WholesaleProductListUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WholesaleProductLists.
     */
    data: XOR<WholesaleProductListUpdateManyMutationInput, WholesaleProductListUncheckedUpdateManyInput>
    /**
     * Filter which WholesaleProductLists to update
     */
    where?: WholesaleProductListWhereInput
    /**
     * Limit how many WholesaleProductLists to update.
     */
    limit?: number
  }

  /**
   * WholesaleProductList updateManyAndReturn
   */
  export type WholesaleProductListUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * The data used to update WholesaleProductLists.
     */
    data: XOR<WholesaleProductListUpdateManyMutationInput, WholesaleProductListUncheckedUpdateManyInput>
    /**
     * Filter which WholesaleProductLists to update
     */
    where?: WholesaleProductListWhereInput
    /**
     * Limit how many WholesaleProductLists to update.
     */
    limit?: number
  }

  /**
   * WholesaleProductList upsert
   */
  export type WholesaleProductListUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * The filter to search for the WholesaleProductList to update in case it exists.
     */
    where: WholesaleProductListWhereUniqueInput
    /**
     * In case the WholesaleProductList found by the `where` argument doesn't exist, create a new WholesaleProductList with this data.
     */
    create: XOR<WholesaleProductListCreateInput, WholesaleProductListUncheckedCreateInput>
    /**
     * In case the WholesaleProductList was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WholesaleProductListUpdateInput, WholesaleProductListUncheckedUpdateInput>
  }

  /**
   * WholesaleProductList delete
   */
  export type WholesaleProductListDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
    /**
     * Filter which WholesaleProductList to delete.
     */
    where: WholesaleProductListWhereUniqueInput
  }

  /**
   * WholesaleProductList deleteMany
   */
  export type WholesaleProductListDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WholesaleProductLists to delete
     */
    where?: WholesaleProductListWhereInput
    /**
     * Limit how many WholesaleProductLists to delete.
     */
    limit?: number
  }

  /**
   * WholesaleProductList without action
   */
  export type WholesaleProductListDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WholesaleProductList
     */
    select?: WholesaleProductListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WholesaleProductList
     */
    omit?: WholesaleProductListOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ProductcategoryScalarFieldEnum: {
    id: 'id',
    category: 'category',
    order: 'order'
  };

  export type ProductcategoryScalarFieldEnum = (typeof ProductcategoryScalarFieldEnum)[keyof typeof ProductcategoryScalarFieldEnum]


  export const WholesaleProductListScalarFieldEnum: {
    id: 'id',
    productname: 'productname',
    productname_ta: 'productname_ta',
    productPrice: 'productPrice',
    productDiscountPrice: 'productDiscountPrice',
    quantity: 'quantity',
    category: 'category',
    packagingType: 'packagingType',
    productCount: 'productCount',
    createDate: 'createDate',
    isactive: 'isactive'
  };

  export type WholesaleProductListScalarFieldEnum = (typeof WholesaleProductListScalarFieldEnum)[keyof typeof WholesaleProductListScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ProductcategoryWhereInput = {
    AND?: ProductcategoryWhereInput | ProductcategoryWhereInput[]
    OR?: ProductcategoryWhereInput[]
    NOT?: ProductcategoryWhereInput | ProductcategoryWhereInput[]
    id?: IntFilter<"Productcategory"> | number
    category?: StringFilter<"Productcategory"> | string
    order?: IntFilter<"Productcategory"> | number
  }

  export type ProductcategoryOrderByWithRelationInput = {
    id?: SortOrder
    category?: SortOrder
    order?: SortOrder
  }

  export type ProductcategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ProductcategoryWhereInput | ProductcategoryWhereInput[]
    OR?: ProductcategoryWhereInput[]
    NOT?: ProductcategoryWhereInput | ProductcategoryWhereInput[]
    category?: StringFilter<"Productcategory"> | string
    order?: IntFilter<"Productcategory"> | number
  }, "id">

  export type ProductcategoryOrderByWithAggregationInput = {
    id?: SortOrder
    category?: SortOrder
    order?: SortOrder
    _count?: ProductcategoryCountOrderByAggregateInput
    _avg?: ProductcategoryAvgOrderByAggregateInput
    _max?: ProductcategoryMaxOrderByAggregateInput
    _min?: ProductcategoryMinOrderByAggregateInput
    _sum?: ProductcategorySumOrderByAggregateInput
  }

  export type ProductcategoryScalarWhereWithAggregatesInput = {
    AND?: ProductcategoryScalarWhereWithAggregatesInput | ProductcategoryScalarWhereWithAggregatesInput[]
    OR?: ProductcategoryScalarWhereWithAggregatesInput[]
    NOT?: ProductcategoryScalarWhereWithAggregatesInput | ProductcategoryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Productcategory"> | number
    category?: StringWithAggregatesFilter<"Productcategory"> | string
    order?: IntWithAggregatesFilter<"Productcategory"> | number
  }

  export type WholesaleProductListWhereInput = {
    AND?: WholesaleProductListWhereInput | WholesaleProductListWhereInput[]
    OR?: WholesaleProductListWhereInput[]
    NOT?: WholesaleProductListWhereInput | WholesaleProductListWhereInput[]
    id?: IntFilter<"WholesaleProductList"> | number
    productname?: StringFilter<"WholesaleProductList"> | string
    productname_ta?: StringNullableFilter<"WholesaleProductList"> | string | null
    productPrice?: StringNullableFilter<"WholesaleProductList"> | string | null
    productDiscountPrice?: StringNullableFilter<"WholesaleProductList"> | string | null
    quantity?: IntFilter<"WholesaleProductList"> | number
    category?: StringFilter<"WholesaleProductList"> | string
    packagingType?: StringNullableFilter<"WholesaleProductList"> | string | null
    productCount?: IntNullableFilter<"WholesaleProductList"> | number | null
    createDate?: StringNullableFilter<"WholesaleProductList"> | string | null
    isactive?: BoolFilter<"WholesaleProductList"> | boolean
  }

  export type WholesaleProductListOrderByWithRelationInput = {
    id?: SortOrder
    productname?: SortOrder
    productname_ta?: SortOrderInput | SortOrder
    productPrice?: SortOrderInput | SortOrder
    productDiscountPrice?: SortOrderInput | SortOrder
    quantity?: SortOrder
    category?: SortOrder
    packagingType?: SortOrderInput | SortOrder
    productCount?: SortOrderInput | SortOrder
    createDate?: SortOrderInput | SortOrder
    isactive?: SortOrder
  }

  export type WholesaleProductListWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: WholesaleProductListWhereInput | WholesaleProductListWhereInput[]
    OR?: WholesaleProductListWhereInput[]
    NOT?: WholesaleProductListWhereInput | WholesaleProductListWhereInput[]
    productname?: StringFilter<"WholesaleProductList"> | string
    productname_ta?: StringNullableFilter<"WholesaleProductList"> | string | null
    productPrice?: StringNullableFilter<"WholesaleProductList"> | string | null
    productDiscountPrice?: StringNullableFilter<"WholesaleProductList"> | string | null
    quantity?: IntFilter<"WholesaleProductList"> | number
    category?: StringFilter<"WholesaleProductList"> | string
    packagingType?: StringNullableFilter<"WholesaleProductList"> | string | null
    productCount?: IntNullableFilter<"WholesaleProductList"> | number | null
    createDate?: StringNullableFilter<"WholesaleProductList"> | string | null
    isactive?: BoolFilter<"WholesaleProductList"> | boolean
  }, "id">

  export type WholesaleProductListOrderByWithAggregationInput = {
    id?: SortOrder
    productname?: SortOrder
    productname_ta?: SortOrderInput | SortOrder
    productPrice?: SortOrderInput | SortOrder
    productDiscountPrice?: SortOrderInput | SortOrder
    quantity?: SortOrder
    category?: SortOrder
    packagingType?: SortOrderInput | SortOrder
    productCount?: SortOrderInput | SortOrder
    createDate?: SortOrderInput | SortOrder
    isactive?: SortOrder
    _count?: WholesaleProductListCountOrderByAggregateInput
    _avg?: WholesaleProductListAvgOrderByAggregateInput
    _max?: WholesaleProductListMaxOrderByAggregateInput
    _min?: WholesaleProductListMinOrderByAggregateInput
    _sum?: WholesaleProductListSumOrderByAggregateInput
  }

  export type WholesaleProductListScalarWhereWithAggregatesInput = {
    AND?: WholesaleProductListScalarWhereWithAggregatesInput | WholesaleProductListScalarWhereWithAggregatesInput[]
    OR?: WholesaleProductListScalarWhereWithAggregatesInput[]
    NOT?: WholesaleProductListScalarWhereWithAggregatesInput | WholesaleProductListScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"WholesaleProductList"> | number
    productname?: StringWithAggregatesFilter<"WholesaleProductList"> | string
    productname_ta?: StringNullableWithAggregatesFilter<"WholesaleProductList"> | string | null
    productPrice?: StringNullableWithAggregatesFilter<"WholesaleProductList"> | string | null
    productDiscountPrice?: StringNullableWithAggregatesFilter<"WholesaleProductList"> | string | null
    quantity?: IntWithAggregatesFilter<"WholesaleProductList"> | number
    category?: StringWithAggregatesFilter<"WholesaleProductList"> | string
    packagingType?: StringNullableWithAggregatesFilter<"WholesaleProductList"> | string | null
    productCount?: IntNullableWithAggregatesFilter<"WholesaleProductList"> | number | null
    createDate?: StringNullableWithAggregatesFilter<"WholesaleProductList"> | string | null
    isactive?: BoolWithAggregatesFilter<"WholesaleProductList"> | boolean
  }

  export type ProductcategoryCreateInput = {
    category: string
    order?: number
  }

  export type ProductcategoryUncheckedCreateInput = {
    id?: number
    category: string
    order?: number
  }

  export type ProductcategoryUpdateInput = {
    category?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ProductcategoryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    category?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ProductcategoryCreateManyInput = {
    id?: number
    category: string
    order?: number
  }

  export type ProductcategoryUpdateManyMutationInput = {
    category?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ProductcategoryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    category?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type WholesaleProductListCreateInput = {
    productname: string
    productname_ta?: string | null
    productPrice?: string | null
    productDiscountPrice?: string | null
    quantity: number
    category: string
    packagingType?: string | null
    productCount?: number | null
    createDate?: string | null
    isactive?: boolean
  }

  export type WholesaleProductListUncheckedCreateInput = {
    id?: number
    productname: string
    productname_ta?: string | null
    productPrice?: string | null
    productDiscountPrice?: string | null
    quantity: number
    category: string
    packagingType?: string | null
    productCount?: number | null
    createDate?: string | null
    isactive?: boolean
  }

  export type WholesaleProductListUpdateInput = {
    productname?: StringFieldUpdateOperationsInput | string
    productname_ta?: NullableStringFieldUpdateOperationsInput | string | null
    productPrice?: NullableStringFieldUpdateOperationsInput | string | null
    productDiscountPrice?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    category?: StringFieldUpdateOperationsInput | string
    packagingType?: NullableStringFieldUpdateOperationsInput | string | null
    productCount?: NullableIntFieldUpdateOperationsInput | number | null
    createDate?: NullableStringFieldUpdateOperationsInput | string | null
    isactive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type WholesaleProductListUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    productname?: StringFieldUpdateOperationsInput | string
    productname_ta?: NullableStringFieldUpdateOperationsInput | string | null
    productPrice?: NullableStringFieldUpdateOperationsInput | string | null
    productDiscountPrice?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    category?: StringFieldUpdateOperationsInput | string
    packagingType?: NullableStringFieldUpdateOperationsInput | string | null
    productCount?: NullableIntFieldUpdateOperationsInput | number | null
    createDate?: NullableStringFieldUpdateOperationsInput | string | null
    isactive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type WholesaleProductListCreateManyInput = {
    id?: number
    productname: string
    productname_ta?: string | null
    productPrice?: string | null
    productDiscountPrice?: string | null
    quantity: number
    category: string
    packagingType?: string | null
    productCount?: number | null
    createDate?: string | null
    isactive?: boolean
  }

  export type WholesaleProductListUpdateManyMutationInput = {
    productname?: StringFieldUpdateOperationsInput | string
    productname_ta?: NullableStringFieldUpdateOperationsInput | string | null
    productPrice?: NullableStringFieldUpdateOperationsInput | string | null
    productDiscountPrice?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    category?: StringFieldUpdateOperationsInput | string
    packagingType?: NullableStringFieldUpdateOperationsInput | string | null
    productCount?: NullableIntFieldUpdateOperationsInput | number | null
    createDate?: NullableStringFieldUpdateOperationsInput | string | null
    isactive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type WholesaleProductListUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    productname?: StringFieldUpdateOperationsInput | string
    productname_ta?: NullableStringFieldUpdateOperationsInput | string | null
    productPrice?: NullableStringFieldUpdateOperationsInput | string | null
    productDiscountPrice?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    category?: StringFieldUpdateOperationsInput | string
    packagingType?: NullableStringFieldUpdateOperationsInput | string | null
    productCount?: NullableIntFieldUpdateOperationsInput | number | null
    createDate?: NullableStringFieldUpdateOperationsInput | string | null
    isactive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type ProductcategoryCountOrderByAggregateInput = {
    id?: SortOrder
    category?: SortOrder
    order?: SortOrder
  }

  export type ProductcategoryAvgOrderByAggregateInput = {
    id?: SortOrder
    order?: SortOrder
  }

  export type ProductcategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    category?: SortOrder
    order?: SortOrder
  }

  export type ProductcategoryMinOrderByAggregateInput = {
    id?: SortOrder
    category?: SortOrder
    order?: SortOrder
  }

  export type ProductcategorySumOrderByAggregateInput = {
    id?: SortOrder
    order?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type WholesaleProductListCountOrderByAggregateInput = {
    id?: SortOrder
    productname?: SortOrder
    productname_ta?: SortOrder
    productPrice?: SortOrder
    productDiscountPrice?: SortOrder
    quantity?: SortOrder
    category?: SortOrder
    packagingType?: SortOrder
    productCount?: SortOrder
    createDate?: SortOrder
    isactive?: SortOrder
  }

  export type WholesaleProductListAvgOrderByAggregateInput = {
    id?: SortOrder
    quantity?: SortOrder
    productCount?: SortOrder
  }

  export type WholesaleProductListMaxOrderByAggregateInput = {
    id?: SortOrder
    productname?: SortOrder
    productname_ta?: SortOrder
    productPrice?: SortOrder
    productDiscountPrice?: SortOrder
    quantity?: SortOrder
    category?: SortOrder
    packagingType?: SortOrder
    productCount?: SortOrder
    createDate?: SortOrder
    isactive?: SortOrder
  }

  export type WholesaleProductListMinOrderByAggregateInput = {
    id?: SortOrder
    productname?: SortOrder
    productname_ta?: SortOrder
    productPrice?: SortOrder
    productDiscountPrice?: SortOrder
    quantity?: SortOrder
    category?: SortOrder
    packagingType?: SortOrder
    productCount?: SortOrder
    createDate?: SortOrder
    isactive?: SortOrder
  }

  export type WholesaleProductListSumOrderByAggregateInput = {
    id?: SortOrder
    quantity?: SortOrder
    productCount?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}