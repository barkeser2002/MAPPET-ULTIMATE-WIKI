# Örnek: Bilgi çubuğu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](bilgi-cubugu.md) · [sonraki](bilgi-cubugu-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (st.getNumber("bilgi_acik") === 1)
    {
        st.setNumber("bilgi_acik", 0);
        p.sendActionBar("");
        p.send("§7Bilgi çubuğu kapandı.");
        return;
    }

    st.setNumber("bilgi_acik", 1);
    baslat(c, p);
}

function giris(c)
{
    var p = c.getSubject();

    if (p.getStates().getNumber("bilgi_acik") === 1) baslat(c, p);
}

function baslat(c, p)
{
    var jeton = Math.floor(Math.random() * 1000000000);

    p.getStates().setNumber("bilgi_jeton", jeton);           // eski döngü bunu görünce durur
    dongu(c, String(p.getName()), jeton);
}

function dongu(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;                                          // çıktı; giriste yeniden başlar

    var st = p.getStates();

    if (st.getNumber("bilgi_acik") !== 1 || st.getNumber("bilgi_jeton") !== jeton) return;

    var yazi = [];

    for (var i = 0; i < PARCALAR.length; i++) yazi.push(parca(p, PARCALAR[i]));

    p.sendActionBar(yazi.join(" §8| "));
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton); });
}
```
