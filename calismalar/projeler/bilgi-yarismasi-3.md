# Proje P5: Sohbette bilgi yarışması

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](bilgi-yarismasi-2.md) · [sonraki](bilgi-yarismasi-4.md)

## Adım 2: başlatma ve soru sorma

```javascript
function main(c)
{
    if (durum()) { c.send("§cYarışma zaten sürüyor."); return; }

    mappet.set("yarisma", {
        no: -1, jeton: 0, acik: false, puan: {},
        sorular: karistir(SORULAR).slice(0, SORU_SAYISI)
    });

    c.send("§6§lBilgi yarışması başlıyor! §eCevabı sohbete yaz.");
    c.scheduleScript(ARA_TICK, function (e) { sor(e); });
}

function sor(c)
{
    var y = durum();

    if (!y) return;

    y.no++;

    if (y.no >= y.sorular.length) { bitir(c, y); return; }

    y.acik = true;
    y.jeton++;

    var jeton = y.jeton;

    c.send("§e" + (y.no + 1) + "/" + y.sorular.length + " §f" + y.sorular[y.no].s);
    c.scheduleScript(SURE_TICK, function (e) { sureDoldu(e, jeton); });
}

function sureDoldu(c, jeton)
{
    var y = durum();

    if (!y || !y.acik || y.jeton !== jeton) return;

    c.send("§7Süre doldu. Cevap: §f" + y.sorular[y.no].c[0]);
    kapat(c, y);
}

function kapat(c, y)
{
    y.acik = false;
    c.scheduleScript(ARA_TICK, function (e) { sor(e); });
}
```

Akışa bak: `sor` süreyi kurar, `sureDoldu` ya da doğru cevap `kapat`'ı çağırır, `kapat` sıradaki `sor`'u kurar. Zincirin her halkası bir sonrakini kurar; ortada dönen bir döngü yoktur.
