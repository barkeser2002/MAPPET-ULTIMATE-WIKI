# hologram2.js — main() (satır 24)

[← hologram2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var durumlar = oyuncu.getStates();
    var acik = durumlar.has("hologram_gm3_acik") && durumlar.getNumber("hologram_gm3_acik") === 1;
    var isim = oyuncu.getName();

    if (acik)
    {
        // --- KAPAT: normal moda ve ESKI moprha don ---
        durumlar.setNumber("hologram_gm3_acik", 0);

        var oncekiMod = durumlar.has("hologram_onceki_mod") ? durumlar.getString("hologram_onceki_mod") : "survival";

        c.executeCommand('/gamemode ' + oncekiMod + ' ' + isim);

        var eskiMorphVardi = durumlar.getNumber("hologram_eski_morph_var") === 1;

        try
        {
            if (eskiMorphVardi)
            {
                var eskiNbt = durumlar.getString("hologram_eski_morph_nbt");

                oyuncu.setMorph(mappet.createMorph(eskiNbt));
            }
            else
            {
                oyuncu.setMorph(null);
            }
        }
        catch (e)
        {
            // Bazi Mappet surumlerinde setMorph(null) desteklenmeyebilir, yoksay.
        }

        oyuncu.send("§aHologram modu kapatıldı, normal haline döndün!");
    }
    else
    {
        // --- AC: acmadan onceki morph'u kaydet, sonra GM3 + surekli kendi hologramin ---
        var oncekiModKaydet = "survival";

        try
        {
            oncekiModKaydet = oyuncu.getGameMode().toString().toLowerCase();
        }
        catch (e)
        {
            // getGameMode() bu surumde yoksa varsayilan "survival" kullanilir.
        }
```
