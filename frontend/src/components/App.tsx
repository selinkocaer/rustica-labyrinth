import Maze from "./Maze";

export default function App() {
    return (
        <div className="wrap">
            <header>
                <h1>Rustica: The Quantum Labyrinth</h1>
                <p className="sub">10 kapılı bulmaca. Kapıya geldiğinde soru açılır; doğru cevapla ilerle.</p>
            </header>

            <Maze />

            <footer className="foot">
                <small>© {new Date().getFullYear()} Rustica</small>
            </footer>
        </div>
    );
}
