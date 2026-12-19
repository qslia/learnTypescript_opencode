---
name: windows-powershell-syntax
description: Use semicolons instead of && when chaining commands in Windows PowerShell 5.1, and handle Chinese encoding output correctly.
---

## What I do

- Enforce using `;` instead of `&&` when chaining multiple commands in Windows PowerShell 5.1
- Avoid parser errors caused by `&&` not being a valid operator in PowerShell 5.1
- Prevent garbled Chinese error messages by ensuring commands are parsed correctly

## When to use me

Use this when running shell commands on Windows with PowerShell 5.1 (the default on most Windows systems). 
If you see a ParserError about `&&` or garbled characters like `��ǡ�`, load this skill and replace `&&` with `;`.

## Rules

- Never use `&&` to chain commands in PowerShell 5.1
- Always use `;` for command chaining
- Example: `cd folder; git init; git add .` instead of `cd folder && git init && git add .`
