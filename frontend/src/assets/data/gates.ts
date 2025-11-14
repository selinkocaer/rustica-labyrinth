export type Gate = {
    id: number;
    title: string;
    question: string;
    hint1: string;
    hint2: string;
    image?: string;
};

export const gates: Gate[] = [
    { id: 1, title: "Kapı #1 – Uyanış", question: "1+1", hint1: "Star Wars" },
    { id: 2, title: "Kapı #2 – Yaratık", question: "2+2", hint1: "Ateş" },
    { id: 3, title: "Kapı #3 – Fitne", question: "3+3", hint1: "Kötü"  },
    {
        id: 4,
        title: "Kapı #4 – Saplantı",
        question: "4+4",
        hint1: "Baby Yoda"
    },
    {
        id: 5,
        title: "Kapı #5 – Hırs",
        question: "5+5",
        hint1: "Nefret",
    },
    {
        id: 6,
        title: "Kapı #6 – Varlık",
        question: "6+6",
        hint1: "İsim",
    },
    {
        id: 7,
        title: "Kapı #7 – Şifreleme",
        question: "7+7",
        hint1: "Çöz"
    },
    {
        id: 8,
        title: "Kapı #8 – Melez",
        question: "8+8",
        hint1: "salaklar",
        image: "gate8_child.png",
    },
    {
        id: 9,
        title: "Kapı #9 – Lakap",
        question: "9+9",
        hint1: "İsveç",
    },
    { id: 10, title: "Kapı #10 – Kimlik", question: "10+10" },
];

