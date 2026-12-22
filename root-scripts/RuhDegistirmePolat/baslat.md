# RuhDegistirmePolat.js — baslat() (satır 308)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  TAKASI BAŞLAT
// ---------------------------------------------------------------------
function baslat(c, p, a, b)
{
    var st = p.getStates();
    var kimlik = Number(st.getNumber("tk_kimlik")) + 1;

    st.setNumber("tk_kimlik", kimlik);
    secimiTemizle(st);

    var u1 = String(a.getUniqueId());
    var u2 = String(b.getUniqueId());
    var sg = c.getServer().getStates();
    var bitis = simdi() + (AYAR.zorlaSn + AYAR.temasSn + 15) * 1000;

    sg.setNumber("tk_mesgul_" + u1, bitis);
    sg.setNumber("tk_mesgul_" + u2, bitis);

    var d = { op: String(p.getName()), kimlik: kimlik, u1: u1, u2: u2, tick: 0, temas: 0 };

    kilitle(c, a);
    kilitle(c, b);

    baslikGoster(c, a, "YAKALANDIN", "Hareket edemezsin");
    baslikGoster(c, b, "YAKALANDIN", "Hareket edemezsin");

    mesaj(p, "§e" + a.getName() + "§f ve §e" + b.getName() + "§f yakalandı, birbirine yaklaştırılıyor. Eğilerek çalıştırırsan iptal olur.");
    mesaj(a, "Yakalandın! §e" + b.getName() + "§f ile yaklaştırılıyorsun, hareket edemezsin.");
    mesaj(b, "Yakalandın! §e" + a.getName() + "§f ile yaklaştırılıyorsun, hareket edemezsin.");

    c.scheduleScript(1, function (ctx)
    {
        takasTick(ctx, d);
    });
}
```
