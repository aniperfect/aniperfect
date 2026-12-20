const SITE_CONFIG = {
    name: "AniPerfect Manga",
    telegram: "https://t.me"
};

function makePages(folder, count, ext) {
    const arr = [];
    for (let i = 1; i <= count; i++) {
        arr.push(`${folder}/page-${i}.${ext}`);
    }
    return arr;
}

const MANGA_LIST = [
    {
        id: "spare-me-great-lord",
        title: "Meni kechiring, buyuk hojam!",
        altTitle: "Spare Me, Great Lord!",
        cover: "rasmlar/1-bob/page-1.jpg",
        status: "Davom etmoqda",
        author: "A Hui",
        genres: ["Ekshen", "Sarguzasht", "Komediya", "Fentezi"],
        description: "Lu Shu — oddiy yetim bola, ammo o‘zgarishlar davri boshlangach, u odamlarning salbiy his-tuyg‘ularidan kuch yig‘ish qobiliyatiga ega bo‘ladi...",
        chapters: [
            {
                number: 281,
                title: "281-bob",
                date: "20.12.2026",
                group: "AniPerfect Team",
                pages: makePages("rasmlar/1-bob", 76, "jpg")
            }
        ]
    }
];
