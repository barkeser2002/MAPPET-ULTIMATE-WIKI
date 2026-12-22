# Örnek: Sohbet yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](sohbet-yarismasi-2.md) · [sonraki](sohbet-yarismasi-4.md)

## Kod (devam)

```javascript
function hesap()
{
    var a = 3 + Math.floor(Math.random() * 10), b = 3 + Math.floor(Math.random() * 10), d = Math.floor(Math.random() * 30);

    return { soru: "Hesapla: §b" + a + " x " + b + " + " + d, cevap: String(a * b + d) };
}

function hizliYaz()
{
    var t = sec(CUMLE);

    return { soru: "İlk yazan kazanır: §b" + t, cevap: t };
}

var TUR = [karisikHarf, hesap, hizliYaz];

/* ---- Yarışma ---- */

function oku()
{
    var ham = mappet.get("sohbet.soru");

    return ham ? JSON.parse(String(ham)) : null;
}

function main(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;
    if (!sor(c)) p.send("§eZaten açık bir soru var.");
}

function sor(c)
{
    if (oku()) return false;

    var s = sec(TUR)();

    s.bas = Date.now();
    s.jeton = String(Math.random());
    mappet.set("sohbet.soru", JSON.stringify(s));
    c.send("§6§lYARIŞMA §f" + s.soru + " §7(" + SURE + " sn)");

    var jeton = s.jeton;

    c.scheduleScript(SURE * 20, function (x) { sureDoldu(x, jeton); });
    return true;
}

function sureDoldu(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;     // bilinmiş ya da iptal edilmiş

    mappet.set("sohbet.soru", null);
    c.send("§6§lYARIŞMA §7Bilen çıkmadı. Cevap: §f" + s.cevap);
}

// Türkçe klavyesi olmayan da kazanabilsin: "KIZILTAŞ" ile "kiziltas" aynı sayılır
function sade(t)
{
    return String(t).trim().replace(/İ|I/g, "i").toLowerCase()
        .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
        .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/\s+/g, " ");
}
```
