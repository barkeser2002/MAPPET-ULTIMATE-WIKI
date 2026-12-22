# Örnek: Kapı bekçisi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](kapi-bekcisi-2.md)

**Düzey:** Orta · **Dosya:** [kapi-bekcisi.js](../../raw/ornekler/npc-gorev/kapi-bekcisi.js)

Koşullar bir tabloda durur: bitirilmiş görev, yeterli puan, aranmıyor olmak ve üstünde geçiş belgesi. Biri eksikse nedenini söyler, hepsi tamamsa oyuncuyu içeri ışınlar. İçeriden çıkış serbesttir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `kapi-bekcisi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `main` | - |

- Belgeyi vermek için: adı `§6Geçiş Belgesi` olan bir kâğıt üret (`setDisplayName`).

## Kod

```javascript
/*
 * kapi-bekcisi.js
 * Koşullar sağlanınca oyuncuyu kapının öbür tarafına geçiren bekçi NPC.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "kapi-bekcisi", fonksiyon "main"
 */

var AD = "Kapı Muhafızı";
var DISARI = { x: 100.5, y: 64, z: 200.5 };         // kapının dış tarafı
var ICERI  = { x: 100.5, y: 64, z: 208.5 };         // kapının iç tarafı

// Hepsi sağlanmalı. İstemediğin satırı sil.
var KOSULLAR = [
    { tur: "gorev",  id: "sadakat_yemini", ret: "Önce komutana bağlılığını göster." },
    { tur: "puan",   id: "sehir", enAz: 300, ret: "Şehir halkı sana güvenmiyor." },
    { tur: "state",  anahtar: "aranma", enCok: 0, ret: "Sen aranıyorsun! Defol!" },
    { tur: "esya",   id: "minecraft:paper", ad: "§6Geçiş Belgesi", adet: 1, al: true, ret: "Geçiş belgen yok." }
];
```
