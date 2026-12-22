# Örnek: Hediye kodu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](hediye-kodu-3.md)

## Kod (devam)

```javascript
// En çok hane basamaklı tam sayı; değilse 0
function sayi(s, hane)
{
    s = String(s || "");

    return /^\d+$/.test(s) && s.length <= hane ? parseInt(s, 10) : 0;
}
```

## Ayarlar

- `DENEME_ARASI`: iki deneme arasındaki süre, milisaniye.
- `PARA`: ödülün eklendiği state.

## Nasıl çalışır

- Kodlar sunucu state'inde tek bir JSON olarak durur. Kimin kullandığı ise oyuncunun kendi `rp_kod.<KOD>` state'ine yazılır; böylece kalabalık bir kod sunucu kaydını büyütmez.
- Yanlış, bitmiş ve süresi geçmiş kod aynı yanıtı alır. Farklı yanıt verilseydi oyuncular hangi kodun var olduğunu deneyerek bulabilirdi.
- Var olan kodun üstüne yazılamaz. Kodu silip aynı adla yeniden oluşturursan yeni kod sayılır ve herkes bir kez daha kullanabilir.

## Geliştirme fikirleri

- Kayda `esya` alanı ekleyip para yerine eşya veren kodlar yap.
- Kodu yalnız ilk haftasındaki oyunculara aç: [hoş geldin](hosgeldin.md) scripti ilk girişi `rp_ilk_giris` state'ine yazar.

## İlgili sayfalar

- [JSON ile veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Bekleme süresi](../../rehberler/zamanlama/bekleme-suresi.md)
- [Yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md)
- [Cüzdan](cuzdan.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
