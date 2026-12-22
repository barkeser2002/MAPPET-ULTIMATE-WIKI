# eldrixkorku.js — üst seviye kod

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 8/11 · [önceki](_ust-seviye-7.md) · [sonraki](_ust-seviye-9.md)

```javascript
    { ad: "Donma (Sadece Hareket)", ozel: "don_h", acik: "Hedef yürüyemez ama etrafa bakabilir. Süre bitince serbest kalır." },
    { ad: "Kamera Kilidi", ozel: "kamera", acik: "Hedef yürüyebilir ama kamerasını çeviremez. Süre bitince serbest kalır." },
    { ad: "Titreme (Sarsıntı)", ozel: "titre", acik: "Hedefi ve kamerayı hafifçe sarsar. Sunucu desteğine bağlı." },
    { ad: "Bakışı Çevir (180)", ozel: "cevir", acik: "Hedefin başını bir anda arkaya çevirir. Ürkütücü bir sıçrama." },
    { ad: "Geri İt", ozel: "it", acik: "Görünmez bir el hedefi arkaya doğru iter." },
    { ad: "Panik (Hız + Bulantı)", ozel: "panik", acik: "Hızlanma ve bulantı birlikte: kontrolsüz koşuş." }
];
// Sahte ölüm mesajları: [ad, TR, EN]
var OLUMLER = [
    ["Zombi", "{p}, Zombi tarafından öldürüldü", "{p} was slain by Zombie"],
    ["Creeper", "{p}, Creeper tarafından havaya uçuruldu", "{p} was blown up by Creeper"],
    ["İskelet", "{p}, İskelet tarafından vuruldu", "{p} was shot by Skeleton"],
    ["Yüksekten Düşme", "{p} yüksek bir yerden düştü", "{p} fell from a high place"],
    ["Boğulma", "{p} boğuldu", "{p} drowned"],
    ["Yanma", "{p} yanarak öldü", "{p} burned to death"],
    ["Lav", "{p} lavda yüzmeye çalıştı", "{p} tried to swim in lava"],
    ["Açlık", "{p} açlıktan öldü", "{p} starved to death"],
    ["Büyü", "{p} büyüyle öldürüldü", "{p} was killed by magic"],
    ["Boşluk", "{p} dünyanın dışına düştü", "{p} fell out of the world"],
    ["Wither", "{p} soldu", "{p} withered away"],
    ["Gerçeklikten Silindi", "{p} gerçeklikten silindi", "{p} was erased from reality"]
];
var HAZIR_MESAJLAR = [
    "Seni görüyorum.",
```
