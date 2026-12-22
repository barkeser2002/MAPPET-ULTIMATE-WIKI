# Örnek: Dedektif görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](dedektif-gorevi-4.md) · [sonraki](dedektif-gorevi-6.md)

## Kod (devamı)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var kim = son.substring(4);
    var st = p.getStates();

    if (son.indexOf("suc_") !== 0 || !SUPHELILER.hasOwnProperty(kim)) return;
    if (st.getNumber(OLAY + ".acik") !== 1 || kacTane(st) < GEREKEN) return;

    p.closeUI();

    var kalan = Math.ceil((st.getNumber(OLAY + ".ceza") - Date.now()) / 60000);

    if (kalan > 0) { p.send("§9[Komiser] §fÖnce kanıtlarını gözden geçir. §8(" + kalan + " dk)"); return; }

    if (kim !== SUCLU)
    {
        st.setNumber(OLAY + ".ceza", Date.now() + CEZA_DK * 60000);
        p.send("§9[Komiser] §f" + SUPHELILER[kim] + " o gece başka yerdeydi. Masum birini suçladın!");
        p.playStaticSound("minecraft:entity.villager.no", 1, 0.7);
        return;
    }

    st.setNumber(OLAY + ".acik", 2);
    p.addXp(150);
    p.sendTitle("§6Olay çözüldü");
    p.sendSubtitle("§7Suçlu: " + SUPHELILER[SUCLU]);
    p.playStaticSound("minecraft:ui.toast.challenge_complete", 0.8, 1);
}

function kacTane(st)
{
    var n = 0;

    for (var id in IPUCLARI) if (st.has(OLAY + ".iz." + id)) n++;

    return n;
}

function sayisi(o)
{
    var n = 0;

    for (var k in o) n++;

    return n;
}
```

## Ayarlar

- `IPUCLARI`: `blok` koordinatı ya da `npc` kimliği, ad ve defter notu.
- `SUPHELILER`, `SUCLU`, `GEREKEN`, `CEZA_DK`.
- `OLAY`: state öneki. Yeni olay için scripti kopyala, bunu değiştir.
