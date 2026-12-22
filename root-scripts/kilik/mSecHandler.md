# kilik.js — mSecHandler() (satır 510)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function mSecHandler(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    var son = String(ctx.getLast());
    var st = p.getStates();
    var sayfa = Number(st.getNumber("ms_sayfa"));

    if (isNaN(sayfa)) sayfa = 0;

    var veri = ctx.getData();
    var yazilan = veri.has("isim") ? String(veri.getString("isim")) : "";

    if (son === "pg_prev" || son === "pg_next" || son === "yenile")
    {
        var yeni = son === "pg_prev" ? sayfa - 1 : (son === "pg_next" ? sayfa + 1 : sayfa);

        p.closeUI();
        sayfaGoster(c, p, yeni, yazilan, "");
        return;
    }

    if (son === "isim_don")
    {
        var morf = morfBul(c, yazilan);

        if (morf === "")
        {
            p.closeUI();
            sayfaGoster(c, p, sayfa, yazilan, "Bu isimde kayıtlı morf yok");
            return;
        }

        try
        {
            if (morf === "__yok__") p.setMorph(null);
            else p.setMorph(mappet.createMorph(morf));
        }
        catch (e)
        {
            mappet.getLogger().error("morf_secici isimden uygulanamadi: " + e);
        }

        p.closeUI();
        return;
    }

    if (son.indexOf("don_") === 0)
    {
        var k = parseInt(son.substring(4), 10);
        var liste = kisileriOku(c);
        var no = sayfa * SAYFA + k;

        if (isNaN(k) || no < 0 || no >= liste.length) return;

        var kisi = liste[no];

        try
        {
            if (kisi.morf === "__yok__") p.setMorph(null);
            else p.setMorph(mappet.createMorph(kisi.morf));
        }
        catch (e)
        {
            mappet.getLogger().error("morf_secici uygulanamadi: " + e);
        }

        p.closeUI();
    }
}
```
