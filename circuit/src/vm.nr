pub global MAX_STACK_SIZE: u32 = 10;
pub global MAX_BYTECODE_SIZE: u32 = 20;

pub struct State {
    pub stack: [Field; MAX_STACK_SIZE],
    pub sp: u32
}

impl State {
    pub fn new() -> Self {
        Self { stack: [0; MAX_STACK_SIZE], sp: 0 }
    }
}

pub struct VM {
    state: State,
}

impl VM {
    pub fn new() -> Self {
        Self { state: State::new() }
    }

    pub fn execute_bytecode(&mut self, bytecode: [Field; MAX_BYTECODE_SIZE]) -> State{
        let mut state = self.state; 
        let iterations = MAX_BYTECODE_SIZE/2;
        for i in 0..iterations{
            state = execute_instruction(bytecode, i*2, state);
        }
        state
    }
}

pub fn execute_instruction(bytecode: [Field; MAX_BYTECODE_SIZE], index: u32, state: State) -> State {
    let opcode: Field = bytecode[index];
    let mut state = state;

    if opcode == 0 {    //NOP

    }

    if opcode == 1 {    //PUSH
        state.stack[state.sp] = bytecode[index + 1];
        state.sp += 1;
    }

    if opcode == 2 {    //ADD
        assert(state.sp >= 2, "Invalid ADD: Not enough values on the stack");
        let val = state.stack[state.sp - 1] + state.stack[state.sp - 2];
        state.stack[state.sp - 1] = 0;
        state.sp -= 1;
        state.stack[state.sp - 1] = 0;
        state.sp -= 1;
        state.stack[state.sp] = val;
        state.sp += 1;
    }

    if opcode == 3 {    //SUB
        assert(state.sp >= 2, "Invalid SUB: Not enough values on the stack");
        let val = state.stack[state.sp - 1] - state.stack[state.sp - 2];
        state.stack[state.sp - 1] = 0;
        state.sp -= 1;
        state.stack[state.sp - 1] = 0;
        state.sp -= 1;
        state.stack[state.sp] = val;
        state.sp += 1;
    }

    if opcode == 4 {    //MUL
        assert(state.sp >= 2, "Invalid MUL: Not enough values on the stack");
        let val = state.stack[state.sp - 1] * state.stack[state.sp - 2];
        state.stack[state.sp - 1] = 0;
        state.sp -= 1;
        state.stack[state.sp - 1] = 0;
        state.sp -= 1;
        state.stack[state.sp] = val;
        state.sp += 1;
    }

    if opcode == 5 {    //DIV
        assert(state.sp >= 2, "Invalid DIV: Not enough values on the stack");
        let val = state.stack[state.sp - 1] / state.stack[state.sp - 2];
        state.stack[state.sp - 1] = 0;
        state.sp -= 1;
        state.stack[state.sp - 1] = 0;
        state.sp -= 1;
        state.stack[state.sp] = val;
        state.sp += 1;
    }

    state
}