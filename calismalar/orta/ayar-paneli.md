# Çalışma O5: Ayar paneli

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](ayar-paneli-2.md)

**Düzey:** orta · **Süre:** 35 dk · **Önce oku:** [bileşenler](../../rehberler/arayuz/bilesenler.md), [kapanış ve ayarlar](../../rehberler/arayuz/kapanis-ve-ayarlar.md) · **Önceki:** [B7](../baslangic/ilk-menu.md)

## Görev

Oyuncunun kendi tercihlerini değiştirdiği bir panel yap:

- "Parçacık izi" aç/kapa kutusu, "Menzil" 2 ile 32 arası tam sayı, "Renk" dört seçenekli liste.
- "Kaydet" üç değeri state'e yazsın ve paneli kapatsın.
- Panel yeniden açıldığında kayıtlı değerler seçili gelsin; hiç kayıt yoksa varsayılanlar gelsin.
- Başka fonksiyonlar ayarları tek çağrıyla okuyabilsin: `ayarOku(p)`.

## İpuçları

- State'te boolean yoktur; 1 ve 0 yaz.
- "Kayıt yok" ile "0 kaydedilmiş" aynı şey değildir. `getNumber` ikisinde de 0 verir; ayırmak için `has` kullan.
- Okunma biçimleri: kutu `getBoolean`, tam sayılı sayı kutusu `getInt`, liste `getString`.
