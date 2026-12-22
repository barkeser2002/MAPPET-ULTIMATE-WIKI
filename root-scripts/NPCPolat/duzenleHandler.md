# NPCPolat.js — duzenleHandler() (satır 2280)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](duzenleHandler-2.md)

```javascript
function duzenleHandler(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();
    var states = player.getStates();

    if (last === "geri")
    {
        olusturEkraniAc(c);

        return;
    }

    if (last === "esyaver")
    {
        esyaEkraniAc(c);

        return;
    }

    if (last === "morphekle")
    {
        morphEkraniAc(c);

        return;
    }

    if (last === "kuvvetlendir")
    {
        var kuvvet = sayiOku(data.getString("kuvvet"), 0);
        var hiz = sayiOku(data.getString("hiz"), 0);

        if (kuvvet < 1 || hiz <= 0)
        {
            durumYaz(uiContext, "§c● Kuvvet ve Hız için geçerli sayı gir!", 0xff5555);

            return;
        }

        kuvvet = Math.min(MAX_KUVVET, Math.floor(kuvvet));
        hiz = Math.max(MIN_HIZ, Math.min(MAX_HIZ, hiz));

        states.setNumber(KEY_KUVVET, kuvvet);
        states.setNumber(KEY_HIZ, hiz);

        // Yeşil ışık
        durumYaz(uiContext, "§a● Botunuz kuvvetlendi!", 0x55ff55);
        player.send("§a● Botunuz kuvvetlendi! §7(Kuvvet: " + kuvvet + ", Hız: " + hiz + ") Mevcut botlar da bunu hemen kullanır.");

        return;
    }

    if (last === "skinuygula")
    {
        var yol = String(data.getString("skin")).trim();

        if (yol.length === 0)
        {
            durumYaz(uiContext, "§c● Bir skin linki yaz!", 0xff5555);

            return;
        }

        var sonuc = skiniKaydetVeUygula(c, yol, "manuel");
```
