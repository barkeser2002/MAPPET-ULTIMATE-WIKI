# Örnek: Susuzluk

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](susuzluk-3.md)

## Nasıl çalışır (devam)

- `suOku`, kaydı olmayan oyuncuyu dolu sayar. State yokken `getNumber` 0 döndürdüğü için bu denetim olmasa scripti kurduğun anda herkes susuz kalırdı.
- Su şişesi ile iksirler aynı eşyadır (`minecraft:potion`). Script yalnız `Potion` verisi `minecraft:water` olanı içirir, ötekilere karışmaz.
- Yaratıcı ve izleyici modundakiler ile `rp_afk` işaretli oyuncular susamaz.

## Geliştirme fikirleri

- Sıcak bölgede daha hızlı azalt: koordinat aralıklarını bir listeye yaz, içindeki oyuncuda `AZALMA`yı katla.
- Aynı yapıyla yorgunluk ya da temizlik değeri ekle; `main` içindeki döngü ortak kalabilir.
- Su kaynağına boş elle sağ tıklayınca biraz su ver: `block_interact` tetikleyicisi.

## İlgili sayfalar

- [Eşyaya sağ tık](../../rehberler/esya-tetikleyici/sag-tik.md)
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [AFK durumu](afk-durumu.md)
- [Bayılma](bayilma.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
