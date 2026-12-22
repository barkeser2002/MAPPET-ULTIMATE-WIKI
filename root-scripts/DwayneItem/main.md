# DwayneItem.js — main() (satır 151)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GİRİŞ: ilk çalıştırma = envanter paneli, ikinci çalıştırma = NPC
// ---------------------------------------------------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer())
    {
        return;
    }

    var st = p.getStates();
    var bekleyen = durum(st, K_ESYA) !== "";

    // SHIFT basılıyken: kayıtlı seçimi sil
    if (p.isSneaking() && bekleyen)
    {
        secimiTemizle(st);
        bilgi(p, "§e[Envanter] Kayıtlı seçim silindi.");

        return;
    }

    // Seçim yapılmışsa: NPC'yi getir
    if (bekleyen)
    {
        npcGetir(c, p);

        return;
    }

    // Seçim yok: bakılan oyuncunun envanterini aç
    var hedef = bakilanOyuncu(p);

    if (!hedef)
    {
        bilgi(p, "§c[Envanter] Envanterine bakmak için bir oyuncuya bak (en fazla " + TARAMA_MESAFE + " blok).");

        return;
    }

    envanterAc(c, p, hedef);
}
```
