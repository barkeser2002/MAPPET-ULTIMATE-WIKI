# eldrixkorku.js — üst seviye kod

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 7/11 · [önceki](_ust-seviye-6.md) · [sonraki](_ust-seviye-8.md)

```javascript
    ["Ender Çubuğu", "endRod", 0.03],
    ["Ejder Nefesi", "dragonbreath", 0.03],
    ["Totem", "totem", 0.3],
    ["Kırmızı Toz", "reddust", 0],
    ["Bulut", "cloud", 0.02],
    ["Kalp", "heart", 0],
    ["Kızgın Köylü", "angryVillager", 0],
    ["Nota", "note", 0],
    ["Patlama", "largeexplode", 0],
    ["Havai Fişek", "fireworksSpark", 0.1],
    ["Kritik Vuruş", "crit", 0.3],
    ["Damla (Su)", "dripWater", 0]
];
// Etkiler: pot = iksir adı, ozel = özel davranış
var ETKILER = [
    { ad: "Mide Bulantısı", pot: "nausea", acik: "Ekran dalgalanır, her şey yalpalar. Süre boyunca yenilenir; süt içse de geçmez." },
    { ad: "Körlük", pot: "blindness", acik: "Görüş kapanır. Kısa sürelerle kullan; asıl korku buradadır." },
    { ad: "Yavaşlık", pot: "slowness", acik: "Bacaklar ağırlaşır. Kâbustaki koşamama hissi." },
    { ad: "Hızlanma", pot: "speed", acik: "Hedef istemeden hızlanır; panik koşusu için ideal." },
    { ad: "Gece Görüşü", pot: "night_vision", acik: "Dünya aşırı parlak görünür. Gerçeklik 'yanık' gibi durur." },
    { ad: "Havalanma", pot: "levitation", acik: "Hedef yavaşça yukarı süzülür. Kısa süre kullan." },
    { ad: "Yüksek Zıplama", pot: "jump_boost", acik: "Zıplama gücü artar. Yerçekimi bozulmuş gibi." },
    { ad: "Zayıflık", pot: "weakness", acik: "Vuruşlar güçsüz kalır; güçsüzlük hissi." },
    { ad: "Yorgunluk", pot: "mining_fatigue", acik: "Kazma ve vuruş yavaşlar." },
    { ad: "Donma (Tam Kilit)", ozel: "don", acik: "Hedef kıpırdayamaz ve kamerasını çeviremez. Süre bitince serbest kalır." },
```
