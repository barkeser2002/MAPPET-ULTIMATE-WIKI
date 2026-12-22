# SSS: Başlarken

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](baslarken.md) · [sonraki](baslarken-3.md)

## Panel açılmıyor

- Tuş varsayılan olarak `=` tuşudur. Türkçe klavyede başka bir tuşa denk gelebilir; Minecraft'ın tuş ayarlarında Mappet bölümüne bak ve istediğin tuşu ver.
- Paneli yalnızca yetkili oyuncu açar. Tek oyunculu dünyada hileler açık olmalı, sunucuda operatör yetkin olmalı.

## Script dosyaları nerede duruyor?

Dünya klasöründe `mappet/scripts/` altında, her script bir `.js` dosyasıdır. Yanındaki `.js.json` dosyası o scriptin ayarlarını tutar. Her dünyanın kendi klasörü vardır: bir dünyada yazdığın script ötekinde görünmez. Sunucuda klasör sunucu bilgisayarındadır, seninkinde değil.

## Script benim bilgisayarımda mı çalışıyor?

Hayır, sunucuda. Tek oyunculu dünyada bile oyun arkada küçük bir sunucu çalıştırır ve script orada döner. Bu yüzden script senin klavyeni, ekranını ya da dosyalarını göremez; oyuncuya ancak mesaj, menü, ses ve parçacık yollar.

## Oyuncular scriptimi görebilir mi?

Kodu göremezler: dosya sunucudadır ve panel yetki ister. Menüye yazdıkların ise oyuncunun bilgisayarına gider. Şifre, gizli koordinat ya da yönetici listesi gibi şeyleri menüdeki etikete ya da kutuya koyma; denetimi sunucuda yap ([çalışma O12](../calismalar/orta/sifre-menusu.md)).

## Sunucuya giren oyuncuların da Mappet kurması gerekir mi?

Evet, sunucudakiyle aynı sürümü. Menüler, HUD ve morph'lar oyuncunun kendi ekranında çizilir; modu olmayan ya da sürümü farklı olan oyuncu ya giremez ya da bunları göremez.
