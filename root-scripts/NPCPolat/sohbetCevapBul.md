# NPCPolat.js — sohbetCevapBul() (satır 1291)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kelime listesine en uygun cevabı bulur (hiçbiri uymazsa null)
function sohbetCevapBul(tokens)
{
    var enIyi = null;
    var enSkor = 0;

    for (var i = 0; i < SOHBET.length; i++)
    {
        for (var k = 0; k < SOHBET[i].kaliplar.length; k++)
        {
            var kalip = SOHBET[i].kaliplar[k];
            var tamam = true;

            for (var g = 0; g < kalip.length; g++)
            {
                var grup = kalip[g];
                var bulundu = false;

                for (var t = 0; t < tokens.length && !bulundu; t++)
                {
                    for (var a = 0; a < grup.length; a++)
                    {
                        if (kelimeBenzer(tokens[t], metinTemizle(grup[a])))
                        {
                            bulundu = true;
                            break;
                        }
                    }
                }

                if (!bulundu)
                {
                    tamam = false;
                    break;
                }
            }

            // Daha çok grup eşleşen kalıp daha özeldir, o kazanır
            if (tamam && kalip.length > enSkor)
            {
                enSkor = kalip.length;
                enIyi = SOHBET[i].cevap;
            }
        }
    }

    return enIyi;
}
```
