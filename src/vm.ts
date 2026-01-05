import { p, MAX_BYTECODE_SIZE, MAX_STACK_SIZE, modInv } from "./utils";

class State {
    stack: bigint[];    //stack
    sp: number

    constructor(){
        this.stack = [];
        this.sp = 0;
    }
}

export class VM {
    state: State;

    constructor(){
        this.state = new State();
    }

    execute_bytecode(bytecode: number[]){
        try{
            if(bytecode.length > MAX_BYTECODE_SIZE){
                throw new Error("Bytecode size limit exceeded");
            } else {
                for(let i = 0; i < MAX_BYTECODE_SIZE/2; i++){
                    execute_instruction(bytecode, i*2, this.state);
                }
            }
        } catch (error) {
            console.log(error);
        }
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
