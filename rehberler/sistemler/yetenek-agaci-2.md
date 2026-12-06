# Rehber: Yetenek ağacı

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](yetenek-agaci.md) · [sonraki](yetenek-agaci-3.md)

```javascript
function veriOku(p)
{
    var st = p.getStates(), liste = ["kok"], acik = { kok: true };

    try
    {
        var ham = JSON.parse(String(st.getString("st_acik")) || "[]");

        for (var i = 0; i < ham.length; i++)
        {
            if (BYID[ham[i]] && !acik[ham[i]]) { acik[ham[i]] = true; liste.push(ham[i]); }
        }
    }
    catch (e) {}

    return { puan: Math.max(0, Math.floor(st.getNumber("st_puan"))), liste: liste, acik: acik };
}

function veriYaz(p, v)
{
    var st = p.getStates();

    st.setNumber("st_puan", v.puan);
    st.setString("st_acik", JSON.stringify(v.liste));
}
```

Yüklerken tanınmayan ve yinelenen kimlikler atılır. Ağaçtan bir düğüm çıkarırsan eski kayıtlar bozulmaz; kök her zaman açıktır.

Açma: kontroller değişiklikten önce yapılır, işlev hata metni ya da `null` döndürür.

```javascript
function gerekTamam(n, v)
{
    for (var i = 0; i < n.ata.length; i++) if (!v.acik[n.ata[i]]) return false;

    return true;
}

function satinAl(p, v, id)
{
    var n = BYID[id];

    if (!n || v.acik[id]) return "Bu yetenek açılamaz.";
    if (!gerekTamam(n, v)) return "Önce önceki yeteneği aç.";
    if (v.puan < n.mal) return "Gereken " + n.mal + " puan, sende " + v.puan + " var.";

    v.puan -= n.mal;
    v.liste.push(id);
    v.acik[id] = true;
    veriYaz(p, v);

    return null;
}
```

Çizim: önce kenarlar, sonra düğümler. Düğümün rengi durumuna göre seçilir: açık, açılabilir (ataları tamam ve puan yetiyor), puan bekleyen, kilitli.

```javascript
function durumRengi(n, v)
{
    if (v.acik[n.id]) return 0xffc62828;
    if (gerekTamam(n, v)) return v.puan >= n.mal ? 0xffffc107 : 0xff8d6e63;

    return 0xff424242;
}
```
