declare module "../rustica_core/pkg/rustica_core.js" {
    export default function init(input?: RequestInfo | URL | Response | BufferSource | WebAssembly.Module): Promise<unknown>;

    // Rust tarafındaki imzaya uyacak şekilde güncelle
    export function check_answer(id: string | number, answer: string, player: string): boolean;
}
