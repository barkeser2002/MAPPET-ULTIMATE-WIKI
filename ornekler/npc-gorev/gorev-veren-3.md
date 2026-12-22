# Örnek: Görev veren NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](gorev-veren-2.md) · [sonraki](gorev-veren-4.md)

## Kod (devamı)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var secim = String(ctx.getLast() || "");

    if (secim !== "kabul" && secim !== "ret") return;

    p.closeUI();

    var sira = siradaki(p);

    if (secim === "ret") { soyle(p, "Kapım açık, fikrin değişirse gel."); return; }
    if (!sira) return;

    if (p.getQuests().add(sira.id))
    {
        p.getStates().setNumber("gorev_gun." + sira.id, bugun());       // başka yoldan tamamlansa da günde bir kez
        soyle(p, "Sana güveniyorum.");
    }
    else p.send("§cPanelde \"" + sira.id + "\" adında bir görev bulunamadı.");
}

// Oyuncunun alabileceği ilk görev
function siradaki(p)
{
    var st = p.getStates();

    for (var i = 0; i < GOREVLER.length; i++)
    {
        var g = GOREVLER[i];

        if (p.getQuests().has(g.id)) return null;
        if (st.getNumber("quests." + g.id) === 0) return g;                         // hiç bitirmemiş
        if (g.gunluk && st.getNumber("gorev_gun." + g.id) !== bugun()) return g;    // bugün yapmamış
    }

    return null;
}

function bugun()
{
    return Math.floor((Date.now() + 3 * 3600000) / 86400000);       // Türkiye saatiyle gün numarası
}

function soyle(p, metin)
{
    p.send("§6[" + AD + "] §f" + metin);
}
```

## Ayarlar

- `GOREVLER`: kimlik, başlık ve üç söz. Sıra listedeki sıradır.
- `gunluk: true`: her gün yeniden alınabilir.
