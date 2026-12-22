# ResettingSword1.js — main() (satır 131)

[← ResettingSword1.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ANA GİRİŞ
// ---------------------------------------------------
function main(c)
{
    var tetik = c.getSubject();

    if (!tetik || !tetik.isPlayer()) return;

    if (!yetkiliMi(tetik))
    {

        return;
    }

    var tetikAd = String(tetik.getName());
    var server = c.getServer();
    var tum = [tetik];   // SADECE scripti çalıştıran oyuncu etkilenir (yanındakiler değil)
    var adlar = [];
    var kaydi = 0;

    for (var i = 0; i < tum.length; i++)
    {
        try
        {
            var st = tum[i].getStates();

            if (sayi(st, "mh_n") < 2) continue;      // geri gidecek kaydı yok

            kaydi++;

            if (sayi(st, "mh_geri") === 1) continue; // zaten sarılıyor

            if (GERI_MODU === "tek")
            {
                // Tek adım: hemen uygula (sarma bayrağına gerek yok)
                st.setNumber("mh_geri", 1);
                adimAt(c, tum[i], tetikAd);
                st.setNumber("mh_geri", 0);
                adlar.push(String(tum[i].getName()));
            }
            else
            {
                st.setNumber("mh_geri", 1);
                adlar.push(String(tum[i].getName()));
            }
        }
        catch (e) {}
    }

    if (kaydi === 0)
    {

        return;
    }

    if (adlar.length === 0)
    {

        return;
    }

    if (GERI_MODU === "tek")
    {

        return;
    }


    // İlk adım hemen, sonrakiler ADIM_TICK aralıkla
    dongu(c, adlar, tetikAd);
}
```
