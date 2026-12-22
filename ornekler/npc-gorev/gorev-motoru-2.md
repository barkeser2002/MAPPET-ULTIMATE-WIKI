# Örnek: Görev motoru

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](gorev-motoru.md) · [sonraki](gorev-motoru-3.md)

## Kod (devamı)

```javascript
// veren / alan: NPC panel kimliği. onkosul: önce bitmesi gereken görevler.
// Hedef türleri: oldur (varlik), topla (esya, teslimde alınır), konus (npc, soz), git (x, y, z, r, isteğe bağlı boyut)
var GOREVLER = {
    kayip_koyun: {
        ad: "Kayıp Koyun", veren: "coban", alan: "coban",
        teklif: "Koyunlarımdan biri gece kaçtı. Tepedeki pınara bakıp bana haber verir misin?",
        bitis: "Demek pınardaymış... Kurt izleri de mi vardı?",
        hedefler: [{ tur: "git", x: 210, y: 78, z: -60, r: 8, yazi: "Tepedeki pınara bak" }],
        odul: { xp: 20 }
    },
    kurt_izi: {
        ad: "Kurt İzi", veren: "coban", alan: "koruyucu", onkosul: ["kayip_koyun"],
        teklif: "Kurtları azalt, kanıt olarak kemik getir. Sonra koruyucuya anlat olanları.",
        bitis: "Çoban haklıymış. Bunları iyi bilirim, sürü büyümüş.",
        hedefler: [
            { tur: "oldur", varlik: "minecraft:wolf", adet: 4, yazi: "Kurt avla" },
            { tur: "topla", esya: "minecraft:bone", adet: 3, yazi: "Kemik topla" }
        ],
        odul: { xp: 60, esya: [["minecraft:emerald", 3]] }
    },
    eski_dost: {
        ad: "Eski Dost", veren: "koruyucu", alan: "koruyucu", onkosul: ["kurt_izi"],
        teklif: "Kasabadaki demirciye selamımı söyle, bir de ok ucu iste.",
        bitis: "Osman hâlâ sağ demek! Bu yay senin olsun.",
        hedefler: [{ tur: "konus", npc: "demirci", adet: 1, yazi: "Demirciyle konuş", soz: "Koruyucu mu yolladı seni? Al götür şunları." }],
        odul: { xp: 40, esya: [["minecraft:bow", 1], ["minecraft:arrow", 32]] }
    }
};

/* Kayıt: aktif görevler oyuncunun state'inde JSON olarak durur -> { gorevId: [ilerleme, ...] } */
```
