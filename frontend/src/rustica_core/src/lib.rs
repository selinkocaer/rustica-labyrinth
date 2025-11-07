use wasm_bindgen::prelude::*;

// Türkçe karakterleri ve fazlalıkları normalize et
fn normalize_tr(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for ch in s.chars() {
        let mapped = match ch {
            'Ç' | 'ç' => 'c',
            'Ğ' | 'ğ' => 'g',
            'İ' | 'I' | 'ı' => 'i',
            'Ö' | 'ö' => 'o',
            'Ş' | 'ş' => 's',
            'Ü' | 'ü' => 'u',
            '-' | '_' | '.' | ',' | ';' | ':' | '!' | '?' | '(' | ')' | '[' | ']' | '{' | '}' | '"' | '\'' | '’' | '“' | '”' => ' ',
            _ => ch.to_ascii_lowercase(),
        };
        out.push(mapped);
    }
    out.split_whitespace().collect::<Vec<_>>().join(" ")
}

fn any_match(ans: &str, options: &[&str]) -> bool {
    let a = normalize_tr(ans);
    options.iter().any(|opt| normalize_tr(opt) == a)
}

#[wasm_bindgen]
pub fn check_answer(id: u32, answer: String, _player: String) -> bool {
    match id {
        1 => any_match(&answer, &["yoda"]),
        2 => any_match(&answer, &["ev yakan kedi", "evi yakan kedi"]),
        3 => any_match(&answer, &["deccal"]),
        4 => any_match(&answer, &["çok tatlı", "cok tatli"]),
        5 => any_match(&answer, &["kürt", "kürtler"]),
        6 => any_match(&answer, &["aziz"]),
        7 => any_match(&answer, &["muhittin"]),
        8 => any_match(&answer, &["sevcan fuat", "fuat sevcan", "sevcanfuat", "fuatsevcan"]),
        9 => any_match(&answer, &["çingene", "cingene"]),
        10 => any_match(&answer, &["deniz kenarı", "deniz kenarinda"]),
        _ => false,
    }
}
