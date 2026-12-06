# Çalışma İ6: Kayıt biçimini değiştirme: veri göçü

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](veri-gocu.md) · [sonraki](veri-gocu-3.md)

## Çözüm

```javascript
var SURUM = 2;

function varsayilan()
{
    return { surum: SURUM, para: 0, seviye: 1, rozetler: [] };
}

function profilOku(p)
{
    var st = p.getStates(), ham = String(st.getString("profil")), pr = null;

    if (ham)
    {
        try { pr = JSON.parse(ham); }
        catch (e)
        {
            st.setString("profil_bozuk", ham);
            mappet.getLogger().error("profil bozuk, yedeklendi: " + p.getName());
        }
    }

    if (!pr || typeof pr !== "object" || Array.isArray(pr)) pr = eskidenAl(st);

    return tamamla(pr);
}

// sürüm 1: para ve seviye ayrı anahtarlardaydı
function eskidenAl(st)
{
    var pr = varsayilan();

    if (st.has("para")) pr.para = st.getNumber("para");
    if (st.has("seviye")) pr.seviye = Math.max(1, st.getNumber("seviye"));

    return pr;
}
```

```javascript
function tamamla(pr)
{
    var v = varsayilan();

    for (var k in v)
    {
        if (!pr.hasOwnProperty(k) || typeof pr[k] !== typeof v[k]) pr[k] = v[k];
    }

    if (!Array.isArray(pr.rozetler)) pr.rozetler = [];

    pr.surum = SURUM;

    return pr;
}

function profilYaz(p, pr)
{
    var st = p.getStates();

    st.setString("profil", JSON.stringify(pr));
    st.reset("para");                       // göç tamam: eski anahtarlar gider
    st.reset("seviye");
}

// örnek kullanım: oyuncuya 10 para ver
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pr = profilOku(p);

    pr.para += 10;
    profilYaz(p, pr);
    p.sendActionBar("§6Para: §f" + pr.para + " §7(seviye " + pr.seviye + ")");
}
```
