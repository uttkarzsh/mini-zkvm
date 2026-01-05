# Mini zkVM (TypeScript + Noir)

This repository contains a **minimal, toy zkVM** built with TypeScript, which generates verifiable proof of its execution.

## Features

- Stack-based VM
- Supports the following opcodes (only for basic arithmetics):
    - [NOP, PUSH, ADD, SUB, MUL, DIV]
- Takes in bytecode as input, and executes it along with a ZK Proof.
- The execution is then verified using a Noir circuit and Barretenberg as the proving backend.


### How to Use:
- Clone the repository.
- Install dependencies.
- **(Optional):** You can also change the maximum size of the stack, and the bytecode supported by the VM.
- Update your bytecode in `index.ts`
- `yarn dev` or `npm run dev`

<u> _**This project is only for learning purposes.**_ </u>
    

