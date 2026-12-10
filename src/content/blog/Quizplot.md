---
title: "Quizploit: Binary Analysis and Buffer Overflow"
description: "A quiz about binaries"
date: 2026-06-15
category: writeup
tags: [pwn, binary-analysis, buffer-overflow, ret2win, checksec, elf, picoctf]
event: "picoCTF"
draft: false
---

---
title: "Quizploit: Binary analysis and buffer overflow"
description: "A picoCTF binary exploitation challenge that tests ELF analysis, security protections, and identifying a ret2win-style buffer overflow vulnerability."
date: 2026-12-10
category: writeup
tags: [pwn, binary-analysis, buffer-overflow, ret2win, picoctf]
event: "picoCTF"
draft: false
---

A beginner-friendly binary exploitation challenge from picoCTF. We're given two files: a binary executable and its C source code, which allows us to inspect the program and understand the vulnerability before interacting with the challenge.

The goal is to analyze the binary, identify its security protections, and answer a series of questions correctly to obtain the flag.

## Recon

First, let's inspect the binary's security protections using pwntools:

```yaml
┏[kensya]
┖[~/CTFS/picoCTF/Binary/Quizploit]> pwn checksec vuln
[*] '/home/kensya/CTFS/picoCTF/Binary/Quizploit/vuln'
    Arch:       amd64-64-little
    RELRO:      Partial RELRO
    Stack:      No canary found
    NX:         NX enabled
    PIE:        No PIE (0x400000)
    SHSTK:      Enabled
    IBT:        Enabled
    Stripped:   No
```

A few things stand out:

- **No canary:** The binary doesn't have a stack canary to detect stack buffer overflows.
- **NX enabled:** The stack is non-executable, meaning we cannot directly execute injected shellcode from the stack.
- **No PIE:** The binary loads at a fixed base address (`0x400000`), so function addresses remain consistent across executions.
- **Not stripped:** Function symbols are preserved, making it easier to identify functions such as `win()`.

The absence of a stack canary and PIE makes this binary a good candidate for a basic buffer overflow and ret2win technique.

## Identifying the binary

Before answering the quiz, we need to understand the executable's architecture and linking.

We can use the `file` command:

```yaml
┏[kensya]
┖[~/CTFS/picoCTF/Binary/Quizploit]> file vuln
vuln: ELF 64-bit LSB executable, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, BuildID[sha1]=19251d430d5dd4b44a3e8489a8c76f1894676f7d, for GNU/Linux 3.2.0, not stripped
```

From the output, we can identify three important details:

- **64-bit:** The executable uses the x86-64 architecture.
- **Dynamically linked:** It uses shared libraries instead of including all library code directly in the executable.
- **Not stripped:** The binary still contains its symbol information.

These details are enough to answer the first three questions.

## Analyzing the source code

Since the challenge also provides the C source code, we can inspect the vulnerable function directly.

The quiz asks us to identify the buffer size and the number of bytes read into it. By examining the declaration and the `fgets()` call inside `vuln()`, we find:

- Buffer size: `0x15` bytes (21 bytes).
- Input size: `0x90` bytes (144 bytes).

The problem is that `fgets()` is allowed to read significantly more data than the destination buffer can hold.

This creates a stack buffer overflow vulnerability.

We can calculate the maximum excess input size by subtracting the buffer size from the input size:

```text
0x90 - 0x15 = 0x7B
```

Therefore, the difference between the input limit and the buffer size is `0x7B` bytes (123 bytes).

Another important detail in the source code is the existence of a `win()` function that is never called anywhere in the normal program flow.

This is a common indicator of a potential ret2win challenge: if we can overwrite the saved return address, we may be able to redirect execution to `win()`.

## Answering the quiz

After understanding the binary and its source code, we can connect to the challenge using Netcat and answer all thirteen questions.

Here are the answers and where each piece of information comes from:

| Question | Answer | How to identify it |
|---|---|---|
| 1. ELF architecture | `64-bit` | `file vuln` |
| 2. Linking | `dynamic` | `file vuln` |
| 3. Stripped status | `not stripped` | `file vuln` |
| 4. Buffer size | `0x15` | Inspect `vuln()` |
| 5. Input size | `0x90` | Inspect `fgets()` |
| 6. Buffer overflow? | `yes` | Compare buffer and input sizes |
| 7. Vulnerable C function | `fgets` | Inspect the source code |
| 8. Uncalled function | `win` | Analyze the source code |
| 9. Attack type | `buffer overflow` | Based on the vulnerability |
| 10. Overflow difference | `0x7b` | `0x90 - 0x15` |
| 11. Enabled protection | `NX` | `pwn checksec vuln` |
| 12. NX bypass technique | `ROP` | Reuse existing executable code |
| 13. `win()` address | `0x401176` | GDB / objdump |

For the final question, we need to identify the address of `win()`. Since the binary is not stripped, we can inspect its symbols or disassemble the executable to locate the function.

The quiz confirms that its address is:

```text
win() = 0x401176
```

## Completing the challenge

After submitting all thirteen answers, the challenge confirms that every answer is correct.

```text
=========================================================================================================
QUIZ COMPLETE!
=========================================================================================================

🎉 PERFECT SCORE! 🎉
You got 13/13 questions correct!

Flag: picoCTF{my_bIn@4y_3xpl0it_fL@g_8c24d46b}
```

## Flag

```text
picoCTF{my_bIn@4y_3xpl0it_fL@g_8c24d46b}
```

## Takeaways

- `pwn checksec` is a useful first step when analyzing a binary because it reveals important security protections.
- The `file` command helps identify the architecture, linking type, and stripped status of an ELF executable.
- A buffer overflow can occur when a function reads more data than the destination buffer can hold.
- No canary and no PIE make a binary easier to exploit because there is no stack canary check and function addresses remain fixed.
- NX prevents executing injected code on the stack, while techniques such as ROP reuse existing executable instructions instead.

This challenge is a good introduction to binary analysis because it connects basic Linux tools, C source code analysis, and common binary exploitation concepts in one exercise.