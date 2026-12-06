# Rehber: Düzen kutuları: column, row, scroll

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](duzen-kutulari-2.md)

Bileşen sayısı arttıkça her birine koordinat vermek yorucu olur. `column`, `row` ve `grid` içine eklenen bileşenler otomatik dizilir; her biri yeni bir kurucu döndürür ve bileşenler o kurucuya eklenir.

```javascript
function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var ui = mappet.createUI(c, "handler").background();
    var dis = ui.column(4, 6);                 // boşluk, iç kenar

    dis.getCurrent().scroll().rx(0.5).ry(0.5).wh(300, 200).anchor(0.5);

    var kolonlar = dis.row(12);

    kolonlar.getCurrent().h(120);

    var sol = kolonlar.column(3);
    var sag = kolonlar.column(3);

    sol.label("HAREKET").h(11).color(0x9575ff);
    sol.toggle("Uçuş", st.getNumber("hx.fly") === 1).id("fly").h(14);
    kaydirici(sol, "Uçuş hızı", "flyspeed", 2, 1, 10);

    sag.label("GÖRSEL").h(11).color(0x40c4ff);
    sag.toggle("Gece görüşü", st.getNumber("hx.nv") === 1).id("nv").h(14);

    var alt = dis.row(8);

    alt.getCurrent().h(20);
    alt.button("Hepsini kapat").id("all_off").h(20).background(0xc62828);
    alt.button("Kapat").id("close").h(20).background(0x37474f);

    p.openUI(ui);
}

function kaydirici(kutu, etiket, id, deger, min, max)
{
    var satir = kutu.row(4);

    satir.getCurrent().h(16);
    satir.label(etiket).h(16).color(0xb0bec5);
    satir.trackpad(deger).id(id).limit(min, max, false).increment(0.5).h(16);
}
```

Nasıl çalışır:

- `ui.column(boşluk, kenar)` dikey, `ui.row(boşluk)` yatay dizer. İç içe kullanılabilir.
- `kutu.getCurrent()` kutunun kendisini verir; konum, boyut ve `scroll()` onun üstünde ayarlanır.
- Kutu içindeki bileşenlere yalnızca yükseklik (`h`) vermek yeterlidir; genişliği kutu paylaştırır.
