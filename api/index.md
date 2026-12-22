# Mappet API sınıfları

[← Master](../wiki.md)

Parça 1/4 · [sonraki](index-2.md)

Mappet scripting API sınıfları, ne işe yaradıklarına göre. Sınıf sayfası yöntemleri listeler; her yöntemin imzası ve açıklaması kendi sayfasındadır.

Hepsi tek dosyada: [ai/api-turkce.txt](../ai/api-turkce.txt). En çok kullanılan çağrılar: [kopya kâğıtları](../kopya-kagidi/index.md).

## Başlangıç nesneleri

- [IScriptEvent](IScriptEvent/index.md): `c`: script fonksiyonuna gelen olay. Özne, dünya, sunucu, tetikleyicinin değerleri, zamanlama, komut
- [IScriptFactory](IScriptFactory/index.md): `mappet`: her scriptte hazır duran nesne. Morph, eşya, menü, NBT, blok durumu oluşturma; ortak değişkenler
- [IScriptServer](IScriptServer/index.md): Sunucu: oyuncu ve varlık bulma, dünyalar, sunucu state'i, script çalıştırma
- [IMappetLogger](IMappetLogger/index.md): Mappet günlüğüne hata, uyarı ve bilgi yazma
- [IScriptHttpResponse](IScriptHttpResponse/index.md): `c.httpGet` ve `c.httpPost` isteğinin cevabı: durum kodu, gövde, hata (yeni sürüm)

## Varlıklar ve oyuncu

- [IScriptEntity](IScriptEntity/index.md): Bütün varlıklar: konum, bakış, hız, can, hasar, eşya, iksir, morph, kilitleme
- [IScriptPlayer](IScriptPlayer/index.md): Oyuncu: mesaj, başlık, oyun kipi, envanter, deneyim, görevler, menü açma, ses
- [IScriptNpc](IScriptNpc/index.md): Mappet NPC'si: kimlik, davranış ayarları, hız, hasar, takip, devriye
- [IScriptEntityItem](IScriptEntityItem/index.md): Yere düşmüş eşya: yaş, sahip, alınma gecikmesi

## Dünya ve bloklar

- [IScriptWorld](IScriptWorld/index.md): Dünya: blok okuma ve koyma, parçacık, ses, varlık arama, patlama, NPC çağırma, morph gösterme
- [IScriptBlockState](IScriptBlockState/index.md): Blok ve meta değeri; karşılaştırmak ya da yerleştirmek için
- [IScriptTileEntity](IScriptTileEntity/index.md): Sandık, fırın gibi veri taşıyan bloklar
