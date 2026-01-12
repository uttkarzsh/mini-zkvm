import { stat } from "node:fs";
import { p, MAX_BYTECODE_SIZE, MAX_STACK_SIZE, modInv, ITERATIONS, pad_stack } from "./utils";

export class State {
    stack: bigint[];    //stack
    sp: number

    constructor(stack: bigint[], sp: number){
        this.stack = stack;
        this.sp = sp;
    }
}

export class VM {
    state: State;

    constructor(){
        this.state = new State([], 0);
    }

    execute_bytecode(bytecode: number[], initial_state: State): {execution_trace: State[], final_state: State}{
        let execution_trace: State[] = [];
        execution_trace.push(new State([...initial_state.stack], initial_state.sp));

        let state: State = initial_state;

        console.log("initial state: ", initial_state);

        for(let i = 0; i < ITERATIONS; i++){
            state = execute_instruction(bytecode, i*2, state);
            execution_trace.push( new State (
                [...state.stack],
                state.sp
            ));
            console.log("state at step", i, " : ", state);
        }

        console.log("sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss");
        console.log(execution_trace);
        console.log("sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss");

        let final_state: State = state;

        return {execution_trace, final_state};

    }

}


function execute_instruction(bytecode: number[], index:number, state: State): State{
    let opcode: number = bytecode[index];

    switch (opcode) {
        case 0x00:      //NOP
            break;

        case 0x01: {      //PUSH
            if(state.stack.length >= MAX_STACK_SIZE){
                throw new Error("Invalid PUSH: Stack Overflow");
            }
            let val = BigInt(bytecode[index + 1]);
            state.stack.push(val);
            state.sp += 1;
            break;
        }
    
        case 0x02:{      //ADD
            if(state.stack.length < 2){
                throw new Error("Invalid ADD: Not enough values on the stack")
            }
            let a = state.stack.pop()!;
            let b = state.stack.pop()!;
            state.stack.push((a + b) % p);
            state.sp -= 1;
            break;
        }

        case 0x03:{      //SUB
            if(state.stack.length < 2){
                throw new Error("Invalid SUB: Not enough values on the stack")
            }
            let a = state.stack.pop()!;
            let b = state.stack.pop()!;
            state.stack.push((a + p - b) % p);
            state.sp -= 1;
            break;
        }

        case 0x04:{      //MUL
            if(state.stack.length < 2){
                throw new Error("Invalid MUL: Not enough values on the stack")
            }
            let a = state.stack.pop()!;
            let b = state.stack.pop()!;
            state.stack.push((a * b) % p);
            state.sp -= 1;
            break;
        }

        case 0x05:{      //DIV
            if(state.stack.length < 2){
                throw new Error("Invalid MUL: Not enough values on the stack")
            }
            let a = state.stack.pop()!;
            let b = state.stack.pop()!;
            let b_inv = modInv(b);
            state.stack.push((a * b_inv) % p);
            state.sp -= 1;
            break;
        }
    
        default:
            throw new Error("Unidentified Opcode");
    }
    return state;
}
