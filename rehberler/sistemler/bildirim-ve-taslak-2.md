# Rehber: Bildirim, taslak ve canlı metin

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](bildirim-ve-taslak.md) · [sonraki](bildirim-ve-taslak-3.md)

```javascript
function kapanis(p, st)
{
    st.ovl = "";

    if (st.yaz && (String(st.yaz.icerik).trim() || String(st.yaz.konu).trim()))
    {
        taslakKaydet(p, st);
        st.yaz = null;
        p.sendActionBar("§7Yazdığın posta taslaklara kaydedildi.");
    }

    durumYaz(p, st);
}
```

Bunun çalışması için metin kutularının değeri her değişiklikte duruma kopyalanmalı; kapanış anında bileşenlerden okumak için geç olabilir. İşleyicinin başında bütün metin kutuları okunup duruma yazılır:

```javascript
function metinleriOku(st, uc)
{
    var d = uc.getData();

    if (st.yaz)
    {
        if (d.has("tb_konu")) st.yaz.konu = String(d.getString("tb_konu"));
        if (d.has("tb_mesaj")) st.yaz.icerik = String(d.getString("tb_mesaj"));
    }
}
```

Yazarken güncelleme: her tuş vuruşu işleyiciyi çağırır. Her birinde paneli yeniden çizmek ağır olur; yalnızca gerektiğinde çiz.

- Arama kutusu: her değişiklikte liste yenilenir ve sayfa başa döner.
- Alıcı kutusu: yalnızca yazılan son ad değiştiyse öneri listesi yenilenir.
- Karakter sayacı: her 100 karakterde bir yenilenir (`Math.floor(uzunluk / 100)` değiştiyse).

```javascript
if (son === "tb_mesaj" && st.yaz)
{
    var b = Math.floor(String(st.yaz.icerik).length / 100);

    if (b !== st.sayacB) { st.sayacB = b; kat(ctx, "app"); }
}
```

Dikkat edilecekler:

- Metin kutusunun sınırını bileşende ver (`ui.textbox("", 60)`) ve kaydederken yeniden kes (`substring(0, 60)`); istemci sınırına güvenme.
- Oyuncudan gelen metni kaydetmeden önce temizle: baş ve sondaki boşluklar, ayraç olarak kullandığın karakterler (`|`, `:`).
