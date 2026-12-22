# lsloospine.js — analiz

[← lsloospine.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedef oyuncuysa eski oyun modu state'e yazılır. Süre içinde yeniden tetiklenirse ilk mod korunur ve sayaç baştan başlar; böylece hedef izleyici modunda takılı kalmaz.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).
- [gm3Bitir()](gm3Bitir.md): süre dolunca eski oyun modunu geri verir.

## Ayarlar
- `GM3_SURE_SN` (`10`): saniye (istediğin süreye değiştir)
- `K_ESKI_MOD` (`"tele_eski_mod"`): Hedef state: eski oyun modu
- `K_AKTIF` (`"tele_gm3_aktif"`): Hedef state: GM3 sayacı çalışıyor mu (1/0)
- `K_TOK` (`"tele_gm3_tok"`): Hedef state: sayaç kimliği (yeniden tetiklenirse eskisi iptal olur)

## Dikkat
- `VoidlarSpine` olayı sunucuda tanımlı olmalıdır.
- Süre dolmadan çıkan oyuncunun modu geri verilmez.

## İlgili rehberler
- [Süreli etki ve geri alma](../../rehberler/zamanlama/sureli-etki.md)
- [Hız, uçuş ve oyun modu](../../rehberler/hareket/hiz-ve-ucus.md)
