# Çalışma İ2: Bağışıklık ve süre tablosu

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](bagisiklik-tablosu-2.md)

**Düzey:** ileri · **Süre:** 45 dk · **Önce oku:** [scripti eşyaya bağlama](../../rehberler/esya-tetikleyici/scripti-baglama.md), [bölge tablosu](../../rehberler/sistemler/bolge-tablosu.md) · **Önceki:** [O2](../orta/sureli-dondurma.md)

## Görev

Sunucu kuralları şuna benzer satırlarla doludur: "dondurma şu gruba işlemez", "körlük bu gruba yarı süre işler". Bunları `if` zinciriyle yazmak yerine tabloya dök:

- Üç yetenek olsun: `dondur`, `kor`, `yavaslat`. Her birinin herkes için geçerli bir süresi ve gruba özel istisnaları olsun. Süre 0 ise hedef bağışıktır.
- Hedefin grubu state'teki `grup` dizgisidir.
- Tek script üç eşyaya da bağlansın; hangi yeteneğin çalışacağını eşya söylesin.
- Yeni grup ya da yeni süre eklemek kod değiştirmeyi gerektirmesin, yalnızca tabloya satır eklensin.

## İpuçları

- Script bloğunun "özel veri" alanına `{yetenek:"dondur"}` yazarsan script bunu `c.getValue("yetenek")` ile okur.
- İki tablo kur: biri süreler (veri), biri etkiler (fonksiyon). İkisinin anahtarı yetenek adı olsun.
- Tabloda "herkes" için `"*"` anahtarını kullan; grup satırı yoksa ona düş.
