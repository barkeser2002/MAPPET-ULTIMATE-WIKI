# amasyalimentalhistory.js — ekranDosya() (satır 1669)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ekranDosya.md) · [sonraki](ekranDosya-3.md)

```javascript
    kart(B, CX, 56, 176, 188, "KİMLİK DOSYASI", C_MOR);
    yazi(B, "§6" + ad + (h !== null ? " §a(çevrimiçi)" : " §8(çevrimdışı)") +
        "\n§7İlk adım: §f" + (m.ilk > 0 ? tarih(m.ilk) : "bilinmiyor") + "\n§7Son görülme: §f" + (m.son > 0 ? once(m.son) : "-") +
        "\n§7Toplam süre: §f" + sureYaz(m.sure + oturum) + "\n§7Ölüm: §c" + (say.olum || 0) + " §7Öldürme: §6" + (say.oldurme || 0) +
        "\n§7Anılar: §d" + acik + "§7/§f" + an.length + " §8açık" + "\n§7Görev kaydı: §f" + gorev.length +
        "\n§7Zihin kalkanı: §d" + kalkanSeviyesi(ad) +
        (pr !== null ? "\n\n§6Athena RP\n§7Efsane: §f" + (pr.efsane || "-") + "\n§7Sülale: §f" + (pr.sulale || "-") + "\n§7RP puanı: §f" + (pr.rp || 0) : "\n\n§8Athena RP kaydı yok."),
        CX + 10, 70, 162, 170);

    kart(B, CX + 182, 56, 180, 108, "HAYAT İSTATİSTİĞİ", C_CYAN);

    var anahtarlar = ["giris", "sohbet", "mekan", "olum", "oldurme", "ceza", "rp", "ani"];
    var enCok = 1;

    for (var a = 0; a < anahtarlar.length; a++) enCok = Math.max(enCok, Number(say[anahtarlar[a]]) || 0, anahtarlar[a] === "ani" ? an.length : 0);

    for (var b = 0; b < anahtarlar.length; b++)
    {
        var k = anahtarlar[b];
        var deger = k === "ani" ? an.length : (Number(say[k]) || 0);

        B.g.text(KAT[k].ad, CX + 190, 70 + b * 11, argb(C_SOLUK, 255));
        cubuk(B, CX + 236, 71 + b * 11, 100, 6, enCok > 0 ? deger * 100 / enCok : 0, KAT[k].renk);
        B.g.text(String(deger), CX + 342, 70 + b * 11, argb(C_YAZI, 255));
    }

    var dn = denetimOku(c);
    var tm = "";
```
