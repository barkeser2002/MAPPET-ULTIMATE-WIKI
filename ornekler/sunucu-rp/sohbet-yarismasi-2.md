# Örnek: Sohbet yarışması

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](sohbet-yarismasi.md) · [sonraki](sohbet-yarismasi-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var simdi = Date.now(), soru = acikSoru();

    if (soru)
    {
        if (simdi <= soru.bitis) return;

        mappet.set("yarisma.soru", null);
        duyur(c, "§7Süre doldu. Doğru cevap: §f" + soru.cevap[0]);
        return;
    }

    var son = mappet.get("yarisma.an");

    if (son === null) { mappet.set("yarisma.an", simdi); return; }
    if (simdi - Number(son) < ARA_DK * 60000 || c.getServer().getAllPlayers().size() < EN_AZ_OYUNCU) return;

    soru = soruSec();
    soru.bas = simdi;
    soru.bitis = simdi + SURE_SN * 1000;
    mappet.set("yarisma.an", simdi);
    mappet.set("yarisma.soru", JSON.stringify(soru));
    duyur(c, "§6[Yarışma] §f" + soru.soru + " §7(" + SURE_SN + " sn, " + ODUL + " TL)");
}

// Yarı yarıya: listeden soru ya da rastgele hesap
function soruSec()
{
    if (Math.random() < 0.5)
    {
        var a = 10 + Math.floor(Math.random() * 40), b = 2 + Math.floor(Math.random() * 8);

        return { soru: a + " x " + b + " kaç eder?", cevap: [String(a * b)] };
    }

    var s = SORULAR[Math.floor(Math.random() * SORULAR.length)];

    return { soru: s.soru, cevap: s.cevap };
}

// Büyük harf ve ı/i farkını yok sayar; \u0307, "İ" küçülünce i'den ayrı kalan noktadır
function sade(s)
{
    return String(s).trim().toLowerCase().replace(/ı/g, "i").replace(/\u0307/g, "");
}
```
