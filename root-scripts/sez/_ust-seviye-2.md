# sez.js — üst seviye kod

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    doomOlcek:    96,            // Doom'un ölçeği
    doomMorph:    "",            // Boşsa Doom oyuncusunun kendi morph'u kullanılır
    atmosfer:     true,          // Fırtına + gece (bitince eski haline döner)
    sonundaKick:  true,          // Final sonunda herkesi sunucudan atar
    kickMesaj:    "§4§lSEZON FİNALİ §8- §cSezon sona erdi. Küllerin arasından yeniden görüşürüz!",
    kilitSureMs:  900000         // Takılı kalmış finali kilidi bu süre sonra düşer
};
var TAU = Math.PI * 2;
// =====================================================================
//  HİKAYE — KARAKTERLER
// =====================================================================
var KARAKTER = {
    hasan:  { ad: "Fenerci Hasan",    renk: "gray",         ital: true },
    cemal:  { ad: "Komiser Teknobex",    renk: "blue" },
    ayse:   { ad: "Dr. Ayşe",         renk: "green" },
    defne:  { ad: "Küçük Defne",      renk: "light_purple" },
    mikail: { ad: "Rahip Laixty",     renk: "gold" },
    orhan:  { ad: "Mühendis Orhan",   renk: "yellow" },
    doom:   { ad: "Dr.Doom", renk: "dark_green",   kalin: true, metin: "green" },
    kara:   { ad: "Dedektif Lizzy",    renk: "dark_aqua" },
    zehra:  { ad: "Kâhin LsLoo",      renk: "dark_purple" },
    lale:   { ad: "Müzisyen Lale",    renk: "light_purple" }
};
// Müzik kutusu (Defne'nin ninnisi)
var NINNI = [12, 16, 19, 16, 12, 16, 19, 16, 14, 17, 21, 17, 14, 17, 21, 17, 11, 15, 18, 15, 12, 16, 19, 12];
```
