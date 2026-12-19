# TypeScript for Beginners

Welcome to your first TypeScript learning space! This folder contains basic examples and a guide to help you get started with TypeScript.

## What is TypeScript?
TypeScript is a superset of JavaScript that adds **static type definitions**. This means you can define what kind of data your variables, function arguments, and return values should be, which helps catch errors early during development.

## Key Concepts Covered in this Folder

### 1. Basic Types
In `basic_types.ts`, we explore:
- **Primitives**: `string`, `number`, `boolean`.
- **Arrays**: Defining lists of specific types (e.g., `string[]`).
- **Tuples**: Fixed-length arrays with specific types at each position (e.g., `[number, string]`).
- **Enums**: A way to define a set of named constants (e.g., `Role`).

### 2. Interfaces and Type Aliases
In `interfaces_types.ts`, we look at how to define the "shape" of an object:
- **Interfaces**: Best for defining object structures that can be extended.
- **Type Aliases**: Flexible way to name types, including unions and intersections.
- **Optional Properties**: Using `?` to mark a property as optional.

### 3. Functions
In `functions_ts.ts`, we see how to type functions:
- **Parameters**: Specifying the type for every input.
- **Return Types**: Ensuring a function always returns the expected type.
- **Optional Parameters**: Allowing arguments to be skipped.
- **Rest Parameters**: Handling a variable number of arguments.

## How to Run these Examples
Since these are `.ts` files, you need a compiler to run them.

1. **Install TypeScript**:
   ```bash
   npm install -g typescript
   ```
2. **Compile a file**:
   ```bash
   tsc basic_types.ts
   ```
   This will generate a `basic_types.js` file.
3. **Run the JS file**:
   ```bash
   node basic_types.js
   ```

Alternatively, you can use `ts-node` to run them directly without a separate compilation step:
```bash
npx ts-node basic_types.ts
```

### Troubleshooting: ts-node and TypeScript 7 Compatibility

**根本原因：你安装的 TypeScript 版本是 7.x，而 `ts-node` 与 TypeScript 7 不兼容。**

`ts-node` 在启动时会读取 TypeScript 编译器暴露的 `ts.sys` 接口来加载配置，但 TypeScript 7 改用原生 Go 重写后，不再提供这个 JavaScript API，导致 `ts.sys` 为 `undefined`，进而触发 `Cannot read properties of undefined (reading 'fileExists')` 错误。

### 解决方案

**方案一：降级 TypeScript 到 6.x（最快恢复）**

`ts-node` 最新版 10.9.2 与 TypeScript 6 兼容。在项目目录中执行：

```bash
npm install --save-dev typescript@6
```

或指定更具体的版本：

```bash
npm install --save-dev typescript@6.0.3
```

多个来源已验证 TypeScript 6.0.3 下 `ts-node` 可正常工作。

**方案二：改用 `tsx` 运行 TypeScript（推荐长期方案）**

`tsx` 基于 esbuild，不依赖 TypeScript 编译器 API，因此不受 TypeScript 7 影响。安装后直接替换命令：

```bash
npm install --save-dev tsx
npx tsx basic_types.ts
```

注意：`tsx` 只做类型擦除，**不做类型检查**。如需类型检查，应配合 `tsc --noEmit` 使用。

**方案三：使用 Node.js 原生类型剥离（Node 22.18+ / 24+）**

你使用的是 Node.js v26.13.1，已原生支持直接运行 `.ts` 文件（仅擦除类型，不转换 enum 等需要生成代码的语法）：

```bash
node basic_types.ts
```

前提是你的代码只用了纯类型注解（interface、type、泛型等），没有使用 `enum`、装饰器、参数属性等需要生成运行时代码的语法。

### 建议

如果你需要保留 `ts-node` 的类型检查能力，**降级到 TypeScript 6** 是最省事的做法。如果愿意调整工具链，**迁移到 `tsx` + `tsc --noEmit`** 是更面向未来的组合，因为 `ts-node` 自 2023 年 12 月后就没有再发布新版本，与 TypeScript 7 的兼容问题短期内不会修复。

## Next Steps
- Try modifying the `basic_types.ts` file to add a new variable of type `date`.
- Create a new file `complex_objects.ts` and try using nested interfaces.
- Explore **Generics** - the next level of TypeScript!
