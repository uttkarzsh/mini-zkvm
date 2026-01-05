import { VM } from "./vm";
import { valid_bytecode, pad_stack } from "./utils";

function main(){
    let vm = new VM();
    let bytecode = valid_bytecode([0x01, 0x02, 0x01, 0x02, 0x04, 0x00, 0x01, 0x05, 0x00]);

    vm.execute_bytecode(bytecode);
    let stk = pad_stack(vm.state.stack);

    for(let i = 0; i<stk.length; i++){
        console.log("at index", i, ": ",stk[i]);
    }
}

main();