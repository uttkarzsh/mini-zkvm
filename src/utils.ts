export const p: bigint = 21888242871839275222246405745257275088548364400416034343698204186575808495617n;
export const MAX_BYTECODE_SIZE: number = 10;
export const MAX_STACK_SIZE: number = 5;
export const ITERATIONS: number = MAX_BYTECODE_SIZE/2;


export function valid_bytecode(bytecode: number[]): number[]{
    if (bytecode.length > MAX_BYTECODE_SIZE){
        throw new Error("Bytecode too big already");
    } else {
        while (bytecode.length < MAX_BYTECODE_SIZE){
            bytecode.push(0x00);
        }
    }

    return bytecode;
}

function egcd(a: bigint, b: bigint): [bigint, bigint, bigint] {
    if (b === 0n){
        return [a, 1n, 0n]
    };
    const [g, x1, y1] = egcd(b, a % b);
    return [g, y1, x1 - (a / b) * y1];
}

export function modInv(a: bigint): bigint {
    const [g, x] = egcd(a, p);
    if(g !== 1n){
        throw new Error("No inverse");
    }
    return (x % p + p) % p;
}

export function pad_stack(stack: bigint[]): bigint[] {

    while(stack.length < MAX_STACK_SIZE){
        stack.push(0n);
    }
    return stack;
}
