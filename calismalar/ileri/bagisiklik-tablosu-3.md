# Çalışma İ2: Bağışıklık ve süre tablosu

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](bagisiklik-tablosu-2.md) · [sonraki](bagisiklik-tablosu-4.md)

İki yardımcı [O2](../orta/sureli-dondurma.md)'den aynen gelir:

```javascript
function bakilanOyuncu(p)
{
    var isin = p.rayTrace(20);

    if (!isin || !isin.isEntity()) return null;

    var e = isin.getEntity();

    return (e && e.isPlayer() && !e.isSame(p)) ? e : null;
}

function coz(c, ad, bitis)
{
    var hedef = c.getServer().getPlayer(ad);

    if (!hedef || hedef.getStates().getNumber("don_bitis") !== bitis) return;

    hedef.getStates().reset("don_bitis");
    hedef.unlockPosition();
}
```

## Neden böyle

- Kural değişikliği artık veri değişikliği: "muhafızlar 2 saniye donar" tek bir sayıdır. Kuralları yazan kişi ile kodu yazan kişi aynı olmak zorunda değildir.
- `hasOwnProperty` kullanılıyor, `satir[grup] || satir["*"]` değil. İkincisi 0'ı "yok" sayar ve bağışık grubu varsayılan süreyle cezalandırır. Bu, tabloyla çalışırken en sık yapılan hatadır.
- `main` hiçbir yeteneği adıyla anmıyor. Dördüncü yeteneği eklemek iki tabloya birer satırdır; `main` değişmez.
- Bilinmeyen yetenek adı sessizce geçilmiyor, oyuncuya yazılıyor. Eşyada özel veriyi yazmayı unutmak ya da yanlış yazmak kolaydır; hata kendini göstermeli.
- Özel veri sayesinde üç eşya tek scripti paylaşır. Arşivdeki 500 script bloğunun hiçbirinde bu alan kullanılmamış; benzer yetenekler ayrı dosyalara yazılmış (`voidlarhasar.js`, `voidlarbayilt.js`).

## Bağlama

Her eşyanın üç sağ tık tetikleyicisine aynı script bloğu, özel veri alanı farklı: `{yetenek:"dondur"}`, `{yetenek:"kor"}`, `{yetenek:"yavaslat"}`.
