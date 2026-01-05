import { Noir, type CompiledCircuit } from "@noir-lang/noir_js";
import { UltraHonkBackend } from "@aztec/bb.js";
import circuit from "../circuit/target/circuit.json";
import { VM } from "./vm";
import { valid_bytecode, pad_stack } from "./utils";

const noir = new Noir(circuit as CompiledCircuit);
const backend = new UltraHonkBackend(circuit.bytecode, { threads: 1});

async function runZKVM(): Promise<{proof: Uint8Array, publicInputs: string[]}> {
    let vm = new VM();
    let bytecode = valid_bytecode([1, 8, 1, 6, 2, 0, 1, 5, 3, 0]);

    console.log("Executing Bytecode. VM is Running...\n");
    vm.execute_bytecode(bytecode);

    let res = pad_stack(vm.state.stack);
    console.log("Bytecode executed. Resultant stack (", vm.state.sp , "):", res);

    const inputs = {
        bytecode: bytecode,
        expected_state: {
            stack: res.map(x => x.toString()),
            sp: vm.state.sp
        }
    }
    console.log("\nGenerating witness...\n");
    const {witness} = await noir.execute(inputs);

    console.log("Generating Proof...\n");
    const {proof, publicInputs} = await backend.generateProof(witness);

    return {proof, publicInputs}

}

async function verifyExecution(proof: Uint8Array, publicInputs: string[]){
    console.log("\nVerifying Execution...\n");
    const isValidExecution = await backend.verifyProof({proof, publicInputs});

    if (isValidExecution){
        console.log("Execution is Valid...!!");
    } else {
        console.log("Invalid Execution!!");
    }
}


(async () => {
    const {proof, publicInputs} = await runZKVM();
    await verifyExecution(proof, publicInputs);
})().catch(console.error);