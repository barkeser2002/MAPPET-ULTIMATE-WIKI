# Örnek: Element asası

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/8 · [önceki](element-asasi.md) · [sonraki](element-asasi-3.md)

```javascript
var ELEMENTLER = [
    { ad: "§6Ateş", renk: [1, 0.45, 0.05], kod: "§6", bedel: 22, etki: "fire_resistance", yap: atesTopu },
    { ad: "§bBuz", renk: [0.55, 0.85, 1], kod: "§b", bedel: 18, etki: "water_breathing", yap: buzDikeni },
    { ad: "§eŞimşek", renk: [1, 1, 0.45], kod: "§e", bedel: 30, etki: "speed", yap: gokSimsegi },
    { ad: "§2Toprak", renk: [0.45, 0.32, 0.15], kod: "§2", bedel: 40, etki: "resistance", yap: toprakKabugu }
];

var SON = {};       // oyuncu adı -> son kullanım (milisaniye)
var UYARI = {};     // oyuncu adı -> uyarının ekranda kalacağı an

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var ad = String(p.getName()), st = p.getStates(), simdi = Date.now();

    if (simdi - (SON[ad] || 0) < AYAR.ara) return;

    SON[ad] = simdi;

    if (p.isSneaking())
    {
        st.setNumber("asa_element", (st.getNumber("asa_element") + 1) % ELEMENTLER.length);
        ses(p.getWorld(), "ui.button.click", p.getPosition(), 0.4, 1.4);
        goster(p);
        return;
    }

    var el = element(p), mana = manaOku(p);

    if (mana < el.bedel)
    {
        UYARI[ad] = simdi + 1000;
        p.sendActionBar("§cMana yetersiz: §f" + Math.floor(mana) + "/" + el.bedel);
        return;
    }

    manaYaz(p, mana - el.bedel);
    p.swingArm();
    el.yap(c, p, el);
    goster(p);
}

// OnHolderTick, sıklık 10: göstergeyi ve elde tutma etkisini tazeler
function elde(c)
{
    var p = oyuncu(c);

    if (!p) return;

    p.applyPotion(mappet.getPotion(element(p).etki), 40, 0, false);
    // "mana yetersiz" uyarısı okunmadan üstüne yazma
    if (Date.now() > (UYARI[String(p.getName())] || 0)) goster(p);
}
```
