# Örnek: Kapı bekçisi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](kapi-bekcisi.md) · [sonraki](kapi-bekcisi-3.md)

## Kod (devamı)

```javascript
function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    if (uzaklik(p, ICERI) < uzaklik(p, DISARI))     // içerideyse çıkış serbest
    {
        gecir(p, DISARI, "Yolun açık olsun.");
        return;
    }

    for (var i = 0; i < KOSULLAR.length; i++)
    {
        if (!saglanir(p, KOSULLAR[i]))
        {
            p.send("§c[" + AD + "] §f" + KOSULLAR[i].ret);
            p.playStaticSound("minecraft:entity.villager.no", 1, 0.8);
            return;
        }
    }

    for (var j = 0; j < KOSULLAR.length; j++)       // belge ancak bütün koşullar tamamsa alınır
    {
        if (KOSULLAR[j].tur === "esya" && KOSULLAR[j].al) esyaAl(p, KOSULLAR[j]);
    }

    gecir(p, ICERI, "Belgelerin tamam, geçebilirsin.");
}

function saglanir(p, k)
{
    var st = p.getStates();

    if (k.tur === "gorev") return st.getNumber("quests." + k.id) > 0;        // Mappet görevi bitirme sayısı
    if (k.tur === "puan") return st.getNumber("factions." + k.id) >= k.enAz; // fraksiyon puanı
    if (k.tur === "esya") return esyaSay(p, k) >= k.adet;

    var deger = st.getNumber(k.anahtar);

    if (k.enAz !== undefined && deger < k.enAz) return false;
    if (k.enCok !== undefined && deger > k.enCok) return false;

    return true;
}

function uyar(yigin, k)
{
    if (!yigin || yigin.isEmpty() || String(yigin.getItem().getId()) !== k.id) return false;

    return !k.ad || String(yigin.getDisplayName()) === k.ad;     // örste § yazılamaz, renkli ad taklit edilemez
}
```
