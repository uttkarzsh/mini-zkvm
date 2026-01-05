mod vm;
use vm::{State, VM, MAX_BYTECODE_SIZE};

fn main(bytecode: pub [Field; MAX_BYTECODE_SIZE], expected_state: pub State) {
    let mut vm: VM = VM::new();

    let final_state = vm.execute_bytecode(bytecode);
    assert_eq(final_state.stack, expected_state.stack);

}

#[test]
fn test_main(){
    // main([1,2,1,3,2,0,0,0,0,0],State {stack: [5,0,0,0,0], sp: 1});
    // main([1,7,1,10,3,0,1,6,5,0],State {stack: [2,0,0,0,0], sp: 1});
    // // main([1,2,1,3,2,0,0,0],[5,0,0,0,0]);
}

