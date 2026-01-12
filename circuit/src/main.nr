mod vm;
use vm::{State,VM, MAX_BYTECODE_SIZE, ITERATIONS}; 

fn main(bytecode: pub [Field; MAX_BYTECODE_SIZE], execution_trace: [State; ITERATIONS + 1], initial_state: pub State, final_state: pub State) {
    assert_eq(initial_state, execution_trace[0]);
    assert_eq(final_state, execution_trace[ITERATIONS]);

    for i in 0..ITERATIONS{
        assert_eq(execution_trace[i + 1], VM::execute_instruction(bytecode, i*2, execution_trace[i]));
    }
}





//Tests


#[test]
fn test_add(){
    main(
        [1,2,1,3,2,0,0,0,0,0],
        [
            State {stack: [0,0,0,0,0], sp: 0},
            State {stack: [2,0,0,0,0], sp: 1},
            State {stack: [2,3,0,0,0], sp: 2},
            State {stack: [5,0,0,0,0], sp: 1},
            State {stack: [5,0,0,0,0], sp: 1},
            State {stack: [5,0,0,0,0], sp: 1},
        ],
        State {stack: [0,0,0,0,0], sp: 0},
        State {stack: [5,0,0,0,0], sp: 1}
    );
}

#[test]
fn test_sub(){
    main(
        [1,2,1,3,3,0,0,0,0,0],
        [
            State {stack: [0,0,0,0,0], sp: 0},
            State {stack: [2,0,0,0,0], sp: 1},
            State {stack: [2,3,0,0,0], sp: 2},
            State {stack: [1,0,0,0,0], sp: 1},
            State {stack: [1,0,0,0,0], sp: 1},
            State {stack: [1,0,0,0,0], sp: 1},
        ],
        State {stack: [0,0,0,0,0], sp: 0},
        State {stack: [1,0,0,0,0], sp: 1}
    );
}

#[test]
fn test_mul(){
    main(
        [1,2,1,3,4,0,0,0,0,0],
        [
            State {stack: [0,0,0,0,0], sp: 0},
            State {stack: [2,0,0,0,0], sp: 1},
            State {stack: [2,3,0,0,0], sp: 2},
            State {stack: [6,0,0,0,0], sp: 1},
            State {stack: [6,0,0,0,0], sp: 1},
            State {stack: [6,0,0,0,0], sp: 1},
        ],
        State {stack: [0,0,0,0,0], sp: 0},
        State {stack: [6,0,0,0,0], sp: 1}
    );
}

#[test]
fn test_div(){
    main(
        [1,2,1,8,5,0,0,0,0,0],
        [
            State {stack: [0,0,0,0,0], sp: 0},
            State {stack: [2,0,0,0,0], sp: 1},
            State {stack: [2,8,0,0,0], sp: 2},
            State {stack: [4,0,0,0,0], sp: 1},
            State {stack: [4,0,0,0,0], sp: 1},
            State {stack: [4,0,0,0,0], sp: 1},
        ],
        State {stack: [0,0,0,0,0], sp: 0},
        State {stack: [4,0,0,0,0], sp: 1}
    );
}

#[test]
fn test_full(){
    main(
        [1,2,1,8,5,0,1,7,4,0],
        [
            State {stack: [0,0,0,0,0], sp: 0},
            State {stack: [2,0,0,0,0], sp: 1},
            State {stack: [2,8,0,0,0], sp: 2},
            State {stack: [4,0,0,0,0], sp: 1},
            State {stack: [4,7,0,0,0], sp: 2},
            State {stack: [28,0,0,0,0], sp: 1},
        ],
        State {stack: [0,0,0,0,0], sp: 0},
        State {stack: [28,0,0,0,0], sp: 1}
    );
}

