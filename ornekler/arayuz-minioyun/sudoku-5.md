# Örnek: Sudoku

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](sudoku-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), s = oku(p);

    if (!ctx || !s) return;

    if (ctx.isClosed())                      // ara verince süreyi durdur
    {
        s.sure += Date.now() - s.bas;
        yaz(p, s);
        return;
    }

    var son = String(ctx.getLast() || "") || String(ctx.getHotkey() || "");

    if (son === "yeni") { s.bitti = true; yaz(p, s); main(c); return; }
    if (s.bitti) return;

    if (son === "tikla")
    {
        var d = ctx.getData().getList("tikla");
        var x = Math.floor(d.getFloat(0) / KARE), y = Math.floor(d.getFloat(1) / KARE);

        s.sec = Math.max(0, Math.min(8, y)) * 9 + Math.max(0, Math.min(8, x));
    }
    else if (son.indexOf("n_") === 0 && !s.sabit[s.sec]) s.t[s.sec] = Number(son.substring(2));

    ciz(ctx, s);

    if (tamam(s.t))
    {
        var sn = Math.round((s.sure + Date.now() - s.bas) / 1000);

        s.bitti = true;
        ctx.get("durum").label("§aBitti! " + Math.floor(sn / 60) + ":" + (sn % 60 < 10 ? "0" : "") + (sn % 60));
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    }

    yaz(p, s);
}

// Saklanan çözüme değil kurallara bakılır: birden çok çözüm varsa hepsi kabul edilir
function tamam(t)
{
    for (var i = 0; i < 81; i++) if (t[i] === 0 || cakisir(t, i)) return false;

    return true;
}
```

## Geliştirme fikirleri

- Kurşun kalem notları.
- Üç haklı ipucu düğmesi.

## İlgili sayfalar

- [Rehber: tıklama alanı](../../rehberler/grafik/tiklama-alani.md)
- [Rehber: fareyle tahta oyunu](../../rehberler/oyunlar/fareyle-tahta.md)
- [Rehber: state temelleri](../../rehberler/veri-saklama/state-temelleri.md)
