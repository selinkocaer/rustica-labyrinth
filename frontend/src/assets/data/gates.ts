export type Gate = {
    id: number;
    title: string;
    question: string;
    hint1: string;
    hint2: string;
    image?: string;
};

export const gates: Gate[] = [
    { id: 1, title: "Kapı #1 – Uyanış", question: "“First key, the master is.” Tek kelime?", hint1: "Star Wars", hint2: "Yoda" },
    { id: 2, title: "Kapı #2 – Yaratık", question: "Oyunu yapan kişiyi en çok benzettiğin kedi?(cinsini sormuyorum)", hint1: "Ateş", hint2: "Ev yakan kedi" },
    { id: 3, title: "Kapı #3 – Fitne", question: "Sürekli fitne ve fesatlık yapan, kendini küçük dağları yaratmış gibi gören kişiye ne ad verilir?", hint1: "Kötü", hint2: "Deccal" },
    {
        id: 4,
        title: "Kapı #4 – Saplantı",
        question: "Kedisini kendisinin doğurduğuna inanan, psikolojisi bozuk kadının kedisini anlatırken kedisine kullandığı sıfat nedir?",
        hint1: "Baby Yoda",
        hint2: "Çok tatlı",
    },
    {
        id: 5,
        title: "Kapı #5 – Hırs",
        question: "Mepsan tarihi boyunca her pozisyonda iddiasını kanıtlamak için her yolu deneyen, hırsıyla tanınan kişilere ne ad verilir?",
        hint1: "Nefret",
        hint2: "Kürt",
    },
    {
        id: 6,
        title: "Kapı #6 – Varlık",
        question: "Varlığı olay, yokluğu sana koyar. Kimdir bu?",
        hint1: "İsim",
        hint2: "Aziz",
    },
    {
        id: 7,
        title: "Kapı #7 – Şifreleme",
        question: "🐄 ➖ ⚪⚪  +  🏥 ℹ️ 👕  +  #️⃣5️⃣0️⃣ 🧪 🔤",
        hint1: "Çöz",
        hint2: "Muhittin",
    },
    {
        id: 8,
        title: "Kapı #8 – Melez",
        question: "Bu çocuk, hangi iki kişinin birleşimi?",
        hint1: "salaklar",
        hint2: "Sevcan-Fuat",
        image: "/src/assets/data/gate8_child.png",
    },
    {
        id: 9,
        title: "Kapı #9 – Lakap",
        question: "Oyunu kuran kişiye söylenen lakaplardan biri nedir?",
        hint1: "İsveç",
        hint2: "Çingene",
    },
    { id: 10, title: "Kapı #10 – Kimlik", question: "Bu kapı seni yaşamak istediğin eve götürecek.Nerede bu ev?", hint1: "Tatil", hint2: "Deniz Kenarı" },
];
