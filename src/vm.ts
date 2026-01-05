const p: bigint = 21888242871839275222246405745257275088548364400416034343698204186575808495617n;
const MAX_BYTECODE_SIZE: number = 15;

class State {
    stack: bigint[];    //stack
    pc: number;     //program counter

    constructor(){
        this.stack = [];
        this.pc = 0;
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
                while(this.state.pc < bytecode.length){
                    this.state = execute_instruction(bytecode, this.state);
                }
            }
        } catch (error) {
            console.log(error);
        }
    }

}


function execute_instruction(bytecode: number[], state: State): State{
    let opcode: number = bytecode[state.pc];

    switch (opcode) {
        case 0x00:      //NOP
            state.pc += 1;
            break;

        case 0x01: {      //PUSH
            if(bytecode.length <= state.pc + 1){
                throw new Error("Invalid PUSH: Argument not provided");
            }
            let val = BigInt(bytecode[state.pc + 1]);
            state.stack.push(val);
            state.pc += 2;
            break;
        }
    
        case 0x02:{      //ADD
            if(state.stack.length < 2){
                throw new Error("Invalid ADD: Not enough values on the stack")
            }
            let a = state.stack.pop()!;
            let b = state.stack.pop()!;
            state.stack.push((a + b) % p);
            state.pc += 1;
            break;
        }

        case 0x03:{      //SUB
            if(state.stack.length < 2){
                throw new Error("Invalid SUB: Not enough values on the stack")
            }
            let a = state.stack.pop()!;
            let b = state.stack.pop()!;
            state.stack.push((a + p - b) % p);
            state.pc += 1;
            break;
        }

        case 0x04:{      //MUL
            if(state.stack.length < 2){
                throw new Error("Invalid MUL: Not enough values on the stack")
            }
            let a = state.stack.pop()!;
            let b = state.stack.pop()!;
            state.stack.push((a * b) % p);
            state.pc += 1;
            break;
        }
    
        default:
            throw new Error("Unidentified Opcode");
    }
    return state;
}

export function valid_bytecode(bytecode: number[]): number[]{
    if (bytecode.length > MAX_BYTECODE_SIZE){
        throw new Error("Bytecode too big already");
    } else {
        for (let i = bytecode.length; i < MAX_BYTECODE_SIZE; i++){
            bytecode.push(0x00);
        }
    }

    return bytecode;
}

