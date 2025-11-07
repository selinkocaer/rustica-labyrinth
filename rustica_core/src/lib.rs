use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn check_answer(id: u32, answer: String, _player: String) -> bool {
    let mut a = answer.trim().to_lowercase();
    a = a.split_whitespace().collect::<Vec<_>>().join(" ");
    match id {
        1 => a == "yoda",
        2 =>  a == "ev yakan kedi" || a == "evi yakan kedi",
        3 => a == "deccal",
        4 => a == "çok tatlı" || a == "cok tatli",
        5 => a ==  "kürt" || a == "kürtler",
        6 => a == "aziz",
        7 => a == "muhittin",
        8 => {
            let s = a.replace('-', " ").replace('_', " ");
            matches!(s.as_str(), "sevcan fuat" | "fuat sevcan" | "sevcanfuat" | "fuatsevcan")
        },
        9 => a == "çingene" || a == "Çingene" || a == "cingene",
        10 => a == "deniz kenarı" || a == "deniz kenarinda",
        _ => false,    
    }
}
