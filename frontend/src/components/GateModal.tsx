import { useEffect, useRef, useState } from "react";
import type { Gate } from "../assets/data/gates";

// ⬇️ İKİ seviye yukarı: components -> src -> .. = frontend; sonra rustica_core/pkg
import init, { check_answer } from "../rustica_core/pkg/rustica_core.js";

export default function GateModal({ gate, onClose, onCorrect, playerName = "codomer" }: { gate: Gate; onClose: () => void; onCorrect: () => void; playerName?: string }) {
    const [answer, setAnswer] = useState("");
    const [hintLevel, setHintLevel] = useState(0);

    // ⬇️ init’i tek seferlik Promise olarak saklıyoruz
    const initPromise = useRef<Promise<unknown> | null>(null);

    useEffect(() => {
        if (!initPromise.current) {
            // wasm dosyasını açıkça göster + cache-bust parametresi
            const wasmUrl = new URL("../rustica_core/pkg/rustica_core_bg.wasm?v=5", import.meta.url);
            initPromise.current = init(wasmUrl);
        }
    }, []);

    function showToast(message: string, type: "success" | "error") {
        const toast = document.createElement("div");
        toast.textContent = message;
        toast.className = `funny-toast ${type}`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2500);
    }

    async function submit() {
        await (initPromise.current ?? (initPromise.current = init()));

        const idNum = Number(gate.id); // 🔴 çok kritik
        const ok = check_answer(idNum, answer, playerName);

        if (ok) {
            onCorrect();
            const success = [
                "Doğru! 🧠 Zeka sınırlarını zorluyorsun!",
                "Bravo! 🚪 Kapı açıldı… içeri gir.",
                "Mükemmel! 💫 Beyin hücreleri dans ediyor.",
                "Harika iş! 🔓 Bu cevap tarih yazdı.",
                "Ooo! 🧙‍♂️ Bilgelik sende akıyor resmen.",
                "Yine doğru! 👏 Yoda gurur duyuyor.",
                "Efsane! ⚡ Zeka seviyen %9000 üstü!",
                "Boom 💥 Doğru! Kod bile alkışladı seni.",
                "Kapı açıldı! 🔑 Değerin arttı.",
                "Seninle oyun bile rekabet edemez 😎",
            ];
            showToast(success[Math.floor(Math.random() * success.length)], "success");
        } else {
            const fail = ["Yanlış... ama şık bir denemeydi 😅", "Hmm, kedi bile güldü 🐱", "Yanlış... ama az kaldı! 🧩", "Bu cevap başka evrende doğru olabilir 🌌", "Baby Yoda üzüldü 😢", "Kediye sor istersen, o belki bilir 😼", "Hatalı... ama mizahın yerinde 😂", "Tekrar dene, kahve al gel ☕", "Yine olmadı... ama denemek güzeldir 💪", "Yaklaştın ama kapı hala kilitli 🔒"];
            showToast(fail[Math.floor(Math.random() * fail.length)], "error");
        }
    }

    return (
        <div className="modal" onClick={onClose}>
            <div className="dialog" onClick={(e) => e.stopPropagation()}>
                <h3>{gate.title}</h3>
                <p style={{ whiteSpace: "pre-wrap" }}>{gate.question}</p>
                {gate.image && <img src={gate.image} alt={gate.title} className="gate-image" loading="eager" />}

                <input autoFocus placeholder="Cevabın…" value={answer} onChange={(e) => setAnswer(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} />

                <div className="row">
                    <button onClick={() => setHintLevel((h) => Math.min(2, h + 1))}>İpucu</button>
                    <button onClick={submit}>Gönder</button>
                    <button onClick={onClose}>Kapat</button>
                </div>

                {hintLevel >= 1 && <div className="hint">💡 {gate.hint1}</div>}
                {hintLevel >= 2 && <div className="hint">💡 {gate.hint2}</div>}
            </div>
        </div>
    );
}
