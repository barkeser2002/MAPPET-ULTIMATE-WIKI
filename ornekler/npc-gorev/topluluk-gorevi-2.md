# Örnek: Topluluk görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](topluluk-gorevi.md) · [sonraki](topluluk-gorevi-3.md)

## Kod (devamı)

```javascript
function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = c.getServer().getStates();
    var on = "topluluk." + PROJE;
    var el = p.getMainItem();

    if (st.getNumber(on + ".bitti") === 1) { odulVer(p, st, on); return; }

    if (!el || el.isEmpty() || String(el.getItem().getId()) !== ESYA) { pano(p, st, on); return; }

    var adet = Math.min(el.getCount(), HEDEF - st.getNumber(on + ".toplam"));

    if (adet === el.getCount()) p.setMainItem(mappet.createItem("minecraft:air"));
    else { el.setCount(el.getCount() - adet); p.setMainItem(el); }

    var toplam = st.add(on + ".toplam", adet);
    var benim = st.add(on + ".katki." + p.getName(), adet);

    p.send("§6[" + AD + "] §f" + adet + " " + ESYA_ADI + " aldım, sağ ol. §8(senin katkın: " + benim + ")");
    p.sendActionBar(cubuk(toplam) + " §f" + toplam + "/" + HEDEF);
    npc.swingArm();

    if (toplam >= HEDEF) tamamla(c, st, on);
}

function tamamla(c, st, on)
{
    st.setNumber(on + ".bitti", 1);
    c.send("§6§l" + BASLIK + " tamamlandı! §r§fEmeği geçenler ödülünü " + AD + " ile konuşup alabilir.");

    for (var i = 0; i < BITIS_KOMUTLARI.length; i++)
    {
        if (c.executeCommand(BITIS_KOMUTLARI[i]) === 0) c.getPlayer().send("§cÇalışmayan komut: " + BITIS_KOMUTLARI[i]);
    }
}
```
