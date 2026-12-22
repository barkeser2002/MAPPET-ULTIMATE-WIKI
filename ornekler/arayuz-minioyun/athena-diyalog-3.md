# Örnek: Athena diyalog

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](athena-diyalog-2.md) · [sonraki](athena-diyalog-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;
    if (!p.hasAthenaUI()) { p.send("§6" + KISI + ": §f" + SAHNE.giris.yazi); return; }

    ac(c, p, "giris");
}

// Uzun yazıyı kelime bölmeden satırlara ayırır
function satirlaraBol(t)
{
    var kelime = t.split(" "), s = [""];

    for (var i = 0; i < kelime.length; i++)
    {
        var son = s[s.length - 1];

        if (son.length + kelime[i].length + 1 > SATIR_BOYU) s.push(kelime[i]);
        else s[s.length - 1] = son === "" ? kelime[i] : son + " " + kelime[i];
    }

    return s;
}

function ac(c, p, id)
{
    var sahne = SAHNE[id], satir = satirlaraBol(sahne.yazi), i;
    var ui = mappet.createAthenaUI(c, "handler").id("diyalog." + id).title(KISI).size(320, 72 + sahne.secenek.length * 22);

    for (i = 0; i < satir.length; i++) ui.label("m_" + i, "", 14, 10 + i * 13);

    for (i = 0; i < sahne.secenek.length; i++) ui.button("s_" + i, sahne.secenek[i].yazi, 14, 66 + i * 22, 292, 18);

    if (!p.openAthenaUI(ui)) return;

    var jeton = String(Math.random());

    mappet.set("diyalog." + p.getName(), JSON.stringify({ sahne: id, jeton: jeton }));
    yazdir(c, String(p.getName()), satir, 0, HIZ, jeton);
}

function durum(ad)
{
    var ham = mappet.get("diyalog." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}
```
