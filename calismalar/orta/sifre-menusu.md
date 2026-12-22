# Çalışma O12: Şifreli kapı menüsü

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sifre-menusu-2.md)

**Düzey:** orta · **Süre:** 35 dk · **Önce oku:** [ilk menü](../../rehberler/arayuz/ilk-menu.md) · **Önceki:** [B7](../baslangic/ilk-menu.md)

## Görev

Bir düğmeye basınca açılan şifre menüsü yaz:

- Doğru şifrede demir bloklardan yapılmış kapı 5 saniye açılsın, sonra kapansın.
- Yanlışta kalan hak yazsın. Üç yanlışta oyuncu 60 saniye deneyemesin.
- Kapı açıkken ikinci kez açılırsa süre bozulmasın.

## İpuçları

- Kapı için gerçek kapı bloğu gerekmez: `world.fill` ile bir duvarı havaya çevirip geri koy.
- Kilidin bittiği anı sakla: `Date.now() + 60000`. Kalan süre ikisinin farkıdır.
- Kapının açık olduğu bilgisi oyuncuya değil kapıya aittir; sunucu state'inde dursun.
