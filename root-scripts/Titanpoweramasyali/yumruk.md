# Titanpoweramasyali.js — yumruk() (satır 247)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yumruk-2.md)

```javascript
// ---------------------------------------------------------------- yumruk olayi
// Mappet'in saldiri / hasar olayina baglanir. Olayda iki varlik gelir:
// subject (birincil) ve object (ikincil). Hangisinin saldiran oldugu "rol" ayariyla belirlenir.
function yumruk(c)
{
    var st = S(c);
    var cf = cfgGet(st);
    var s = c.getSubject();
    var o = c.getObject();
    var sn = entName(s), on = entName(o);
    var sAuth = !!(s && s.isPlayer() && isAuth(cf, String(s.getName())));
    var oAuth = !!(o && o.isPlayer() && isAuth(cf, String(o.getName())));
    var now = nowMs();

    // kalibrasyon: OyuncuAdi'nin bir MOB'a vurdugu olay rolu ogretir
    var calib = jget(st, NS + "calib", null);

    if (calib && now < calib.until && (sAuth !== oAuth))
    {
        var other = sAuth ? o : s;

        if (other && !other.isPlayer())
        {
            var o2 = jget(st, NS + "cfg", {});

            o2.rol = sAuth ? "subject" : "object";
            jset(st, NS + "cfg", o2);
            st.reset(NS + "calib");
            logAdd(st, "calib", sn, on, "sald\u0131ran = " + o2.rol);

            return;
        }
    }

    var att = null, vic = null;

    if (cf.rol === "object") { att = o; vic = s; }
    else if (cf.rol === "auto") { att = sAuth ? s : (oAuth ? o : null); vic = sAuth ? o : s; }
    else { att = s; vic = o; }

    if (!att || !att.isPlayer() || !isAuth(cf, String(att.getName())))
    {
        // yetkili degil ya da yetkili sadece hasar alan taraf: gurultu yapma, sadece yetkili ilgili olaylari kaydet
        if (sAuth || oAuth) logAdd(st, "skip", sn, on, "sald\u0131ran yetkili de\u011fil");

        return;
    }
```
