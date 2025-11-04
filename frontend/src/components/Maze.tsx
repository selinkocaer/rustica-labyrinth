import { useEffect, useMemo, useState } from "react";
import { gates } from "../assets/data/gates";
import GateModal from "./GateModal";
import init from "../rustica_core/rustica_core.js";

type Cell = "wall" | "path" | "gate" | "player";

const SIZE = 15;

function buildMap(): Cell[][] {
    const map: Cell[][] = Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => "wall" as Cell));
    for (let y = 1; y < SIZE - 1; y++) {
        for (let x = 1; x < SIZE - 1; x++) {
            map[y][x] = "path";
        }
    }
    const doors = [
        [2, 2],
        [4, 3],
        [6, 4],
        [8, 5],
        [10, 6],
        [11, 8],
        [9, 9],
        [7, 10],
        [5, 11],
        [3, 12],
    ] as const;
    doors.forEach(([x, y]) => {
        map[y][x] = "gate";
    });
    return map;
}

export default function Maze() {
    const [ready, setReady] = useState(false);
    const [map] = useState(buildMap);
    const [player, setPlayer] = useState({ x: 1, y: 1 });
    const [progress, setProgress] = useState(0);
    const [openGateId, setOpenGateId] = useState<number | null>(null);
    const [finalOpen, setFinalOpen] = useState(false);
    const [finalGlow, setFinalGlow] = useState(false);

    const gatePoints = useMemo(() => {
        const coords: { id: number; x: number; y: number }[] = [];
        let count = 0;
        for (let y = 0; y < SIZE; y++) {
            for (let x = 0; x < SIZE; x++) {
                if (map[y][x] === "gate") {
                    count++;
                    coords.push({ id: count, x, y });
                }
            }
        }
        return coords;
    }, [map]);

    useEffect(() => {
        (async () => {
            await init();
            setReady(true);
        })();
    }, []);

    useEffect(() => {
        if (progress >= 10 && !finalOpen) {
            setFinalGlow(true);
            const t = setTimeout(() => setFinalOpen(true), 2000);
            return () => clearTimeout(t);
        }
    }, [progress, finalOpen]);

    function showGateLockMessage() {
        const msg = document.createElement("div");
        msg.className = "hud-warning";
        msg.innerText = "🚫 Henüz bu kapıya erişemezsin. Öncekini çözmelisin!";
        document.body.appendChild(msg);
        setTimeout(() => msg.remove(), 2200);
    }

    function tryMove(dx: number, dy: number) {
        const nx = player.x + dx;
        const ny = player.y + dy;
        if (nx < 0 || ny < 0 || nx >= SIZE || ny >= SIZE) return;
        const cell = map[ny][nx];
        if (cell === "wall") return;
        setPlayer({ x: nx, y: ny });

        if (cell === "gate") {
            const gateHere = gatePoints.find((g) => g.x === nx && g.y === ny);
            if (!gateHere) return;
            const needed = progress + 1;
            if (gateHere.id === needed) setOpenGateId(needed);
            else if (gateHere.id < needed) alert("Bu kapıyı zaten geçtin 🔓");
            else showGateLockMessage();
        }
    }

    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (openGateId) return;
            if (e.key === "ArrowUp") tryMove(0, -1);
            else if (e.key === "ArrowDown") tryMove(0, 1);
            else if (e.key === "ArrowLeft") tryMove(-1, 0);
            else if (e.key === "ArrowRight") tryMove(1, 0);
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [player, openGateId]);

    if (!ready) return <div>WASM yükleniyor…</div>;

    return (
        <div style={{ position: "relative" }}>
            <div className="hud">
                <span className="badge">
                    Konum: ({player.x},{player.y})
                </span>
                <span className="badge">İlerleme: {progress}/10</span>
                <span className="badge">Kapıya git ve soruyu çöz!</span>
            </div>

            <div className="grid">
                {Array.from({ length: SIZE }).map((_, y) =>
                    Array.from({ length: SIZE }).map((_, x) => {
                        let cls = map[y][x];
                        if (x === player.x && y === player.y) {
                            return (
                                <div key={`${x}-${y}`} className={`cell player`}>
                                    <img src="/src/assets/character.png" alt="Player" className="player-img" />
                                </div>
                            );
                        }
                        if (map[y][x] === "gate") {
                            const g = gatePoints.find((g) => g.x === x && g.y === y);
                            if (g && g.id <= progress) cls = "path";
                        }
                        return <div key={`${x}-${y}`} className={`cell ${cls}`} />;
                    })
                )}
            </div>

            {finalGlow && <div className="final-light" />}

            <div className="controls">
                <span className="spacer"></span>
                <button onClick={() => tryMove(0, -1)}>↑</button>
                <span className="spacer"></span>

                <button onClick={() => tryMove(-1, 0)}>←</button>
                <span className="empty"></span>
                <button onClick={() => tryMove(1, 0)}>→</button>

                <span className="spacer"></span>
                <button onClick={() => tryMove(0, 1)}>↓</button>
                <span className="spacer"></span>
            </div>

            {openGateId && (
                <GateModal
                    gate={gates[openGateId - 1]}
                    onClose={() => setOpenGateId(null)}
                    onCorrect={() => {
                        setProgress((p) => p + 1);
                        setOpenGateId(null);
                    }}
                />
            )}

            {finalOpen && (
                <div className="modal" onClick={() => setFinalOpen(false)}>
                    <div className="dialog final-dialog" onClick={(e) => e.stopPropagation()}>
                        <h3>Son Mesaj</h3>

                        {(() => {
                            const lines = [
                                "Yolun sonuna geldin.",
                                "Her kapının ardında bir parça gerçek, bir parça sen vardı.",
                                "Bazı sorular kolaydı, bazıları yordu; ama hiçbiri seni durduramadı.",
                                "",
                                "Çünkü bu oyunun cevabı asla sadece kelimelerde gizli değildi.",
                                "Her soruda bir anı, her hatada bir iz, her denemede biraz daha sen vardın.",
                                "",
                                "Belki fark ettin…",
                                "Kodlar arasında sadece bir sistem değil, bir anlam aradın.",
                                "Ve bulduğun şey, satırlarda değil — kalbinde yankılandı.",
                                "",
                                "Bu labirent seni sınamadı.",
                                "Sadece sana kim olduğunu hatırlattı:",
                                "Sabırlı, inatçı, düşünen, hisseden bir ruh olduğunu.",
                                "",
                                "Her yanıtın ardında bir gülümseme saklıydı.",
                                "Her yanlışta biraz daha güçlendin.",
                                "Ve sonunda, bu yolculuğun en doğru cevabı bir sözcük değil… bir his oldu.",
                                "",
                                "‘Değer’di o.",
                                "Kimin ölçtüğü, kimin anladığı, kimin unuttuğu önemli değil.",
                                "Senin değerini hiçbir mesafe eksiltemez.",
                                "Sessizlik bile onu susturamaz.",
                                "O var — çünkü sen varsın.",
                                "",
                                "Bir sistemin içinde bile ışık olmayı seçtin.",
                                "Her karanlık hücreye kendi rengini taşıdın.",
                                "",
                                "Ve şimdi, tüm kapılar ardında sessizlik varken, bir şey fısıldıyor içinden:",
                                "“Bu yol bitmedi.”",
                                "Çünkü değer, bitiş çizgilerinde değil, devam edebilme cesaretindedir.",
                                "",
                                "Teşekkür ederim.",
                                "Bu yolculuğu benimle tamamladığın için.",
                                "",
                                "İyi ki varsın.",
                                "İyi ki doğdun.",
                                "Ve unutma...",
                                "Bazı sistemler çöker, bazı kodlar bozulur.",
                                "Ama gerçekler asla silinmez:",
                                "Sen özelsin.",
                                "Ve hep öyle kalacaksın.",
                            ];

                            function Typewriter() {
                                const [text, setText] = useState("");
                                useEffect(() => {
                                    if (!finalOpen) return;
                                    const full = lines.join("\n");
                                    let i = 0;
                                    const speed = 22;
                                    const timer = setInterval(() => {
                                        setText(full.slice(0, i++));
                                        if (i > full.length) clearInterval(timer);
                                    }, speed);
                                    return () => clearInterval(timer);
                                }, [finalOpen]);

                                return (
                                    <pre className="final-typewriter">
                                        {text}
                                        <span className="caret" />
                                    </pre>
                                );
                            }

                            return <Typewriter />;
                        })()}

                        <div className="row" style={{ justifyContent: "center", marginTop: 12 }}>
                            <button onClick={() => setFinalOpen(false)}>Kapat</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
