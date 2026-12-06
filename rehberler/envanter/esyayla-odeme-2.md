# Rehber: Eşyayla ödeme ve satın alma

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](esyayla-odeme.md)

```javascript
function urunEsyasi(u)
{
    var e = null;

    if (u.snbt)
    {
        try { e = mappet.createItemNBT(u.snbt); } catch (err) { e = null; }

        if (e && !e.isEmpty()) { e.setCount(Math.max(1, u.adet)); return e; }
    }

    try { return mappet.createItem(u.id, Math.max(1, u.adet), Math.max(0, u.meta)); }
    catch (err2) { return null; }
}
```

"Ürün az önce değişti" koruması: oyuncu menüye bakarken yönetici fiyatı ya da ürünü değiştirebilir. Script, oyuncuya gösterdiği ürünün kısa bir imzasını (kimlik, fiyat, adet) saklar ve satın alma anında güncel imzayla karşılaştırır; farklıysa işlemi yapmaz ve "bilgileri kontrol edip yeniden bas" der.

Stok ve ürün listesi sunucu genelinde tek bir JSON kaydında durur, bkz. [JSON kayıt](../veri-saklama/json-kayit.md). Yönetim paneli ayrı bir scripttir ve aynı kaydı düzenler; iki script anahtar adını ortak kullanır.

Dikkat edilecekler:

- Para sayarken yalnızca 0 ile 35 arası yuvalara bak; zırh ve sol el yuvasındaki eşya para sayılmamalı.
- Aynı anda iki oyuncu son ürünü almak isterse ikisi de kontrolü geçebilir. Scriptler tek iş parçacığında sırayla çalıştığı için kontrol ve stok düşme aynı çağrıda yapılırsa sorun olmaz; araya zamanlama (`scheduleScript`) koyma.
- Sayı para birimi için aynı sıra geçerlidir; `dus` yerine state'ten çıkarma yapılır, bkz. [state temelleri](../veri-saklama/state-temelleri.md).
- Menünün kurulumu için bkz. [panel iskeleti](../sistemler/panel-iskeleti.md).

Kaynak scriptler: [`codemanmarket.js`](../../root-scripts/codemanmarket/index.md), [`codemanmarketyonetimpaneli.js`](../../root-scripts/codemanmarketyonetimpaneli/index.md), `zumrutpazariv2amasyali.js`
