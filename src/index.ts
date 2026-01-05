import { valid_bytecode, VM } from "./vm";

function main(){
    let vm = new VM();
    let bytecode = valid_bytecode([0x01, 0x02, 0x01, 0x03, 0x02, 0x01, 0x04, 0x03]);

    vm.execute_bytecode(bytecode);

    for(let i = 0; i<vm.state.stack.length; i++){
        console.log(vm.state.stack[i]);
    }
}

main();