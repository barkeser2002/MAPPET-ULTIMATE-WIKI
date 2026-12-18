# doom.js — animAdim() (satır 2082)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Her tick: kareleri sirayla uygular; animasyon yoksa surekli duruma gore pozu tutar
function animAdim(c, p, r, w)
{
    if (!CFG.morphAnim) return;

    var durus = animDurus(r);

    if (durus !== r.animDurus)
    {
        var eski = r.animDurus;

        r.animDurus = durus;

        var bas = durus === "hizlan" ? "ucus" : durus, bit = (eski === "hizlan" ? "ucus" : eski) + "_bit";

        // Bos durustan bir duruma geciste baslangic, durum bitince "_bit" animasyonu; durumdan duruma dogrudan gecilir
        if (bas && !eski && ANIM[bas]) animOynat(p, r, bas);
        else if (!durus && eski && ANIM[bit]) animOynat(p, r, bit);
    }

    var hedef = durus ? DURUS_POZ[durus] : "";

    if (r.anim)
    {
        var kare = ANIM[r.anim.ad];

        while (r.anim && r.anim.i < kare.length && r.t - r.anim.t0 >= kare[r.anim.i][0])
        {
            var k = kare[r.anim.i];

            // Son kare "normal durus" ise ve bir surekli durum varsa onun pozuna don
            var poz = (k[1] === "" && hedef) ? hedef : k[1];

            pozUygula(p, r, poz, k[2], k[3]);
            r.anim.i++;
        }

        if (r.anim.i >= kare.length)
        {
            var sonKare = kare[kare.length - 1];

            // Son karenin gecisi bitince animasyon biter
            if (r.t - r.anim.t0 >= sonKare[0] + sonKare[2]) r.anim = null;
        }

        return;
    }

    if (r.pozAd !== hedef && r.t % 2 === 0) pozUygula(p, r, hedef, 6, 21);
}
```
