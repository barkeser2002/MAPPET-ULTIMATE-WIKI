# Çalışma İ3: Canlı güncellenen menü: kronometre

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](canli-menu-2.md) · [sonraki](canli-menu-4.md)

```javascript
function dongu(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad);
    var ctx = p ? p.getUIContext() : null;

    if (!ctx || ctx.isClosed()) return;              // menü kapandı: döngü biter

    var d = oku(ad);
    var yazi = ctx.get("sure");

    if (d.jeton !== jeton || !yazi) return;          // yeniden açılmış ya da başka bir menü açık

    if (d.calisiyor)
    {
        ciz(yazi, ctx.get("cubuk"), d);
        ctx.sendToPlayer();
    }

    c.scheduleScript(ARALIK - 1, function (e) { dongu(e, ad, jeton); });      // içeriden bir tick eklenir
}
```

## Neden böyle

- Kronometrenin durumu ile ekranı ayrı. Durum üç sayıdır ve [geçici bellekte](../../rehberler/veri-saklama/gecici-bellek.md) durur; döngü yalnızca ekranı tazeler. Menü kapalıyken döngü yoktur ama `Date.now() - baslangic` büyümeye devam eder.
- `ciz` hem kurulurken hem güncellenirken kullanılıyor: kurucudan dönen bileşen ile `ctx.get` ile alınan bileşen aynı yöntemleri taşır. Menü ilk karede doğru süreyle açılır.
- Jeton çift döngüyü önler. Her açılış sayıyı artırır; eski döngü bir sonraki turunda sayının değiştiğini görür ve çıkar. Jeton olmasaydı her yeniden açılış bir döngü daha eklerdi.
- `!yazi` denetimi, oyuncunun bu menüyü kapatıp iki tick içinde başka bir menü açtığı durumu yakalar: bağlam açıktır ama `sure` kimlikli bileşen yoktur.
- `paused(false)` tek oyunculu dünyada gerekir: onsuz menü açıkken oyun durur ve zamanlanan döngü çalışmaz.
- Kronometre dururken döngü dönmeye devam eder ama paket göndermez. Değişmeyen ekranı yeniden göndermek boşa ağ yüküdür.
