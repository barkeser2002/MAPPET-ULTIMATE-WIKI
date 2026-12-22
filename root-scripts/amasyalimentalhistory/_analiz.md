# amasyalimentalhistory.js — analiz

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Sistem giriş, çıkış, ölüm, gidilen yer ve sohbet kayıtlarını sürekli tutar. Makineye bağlanan kişinin kaydı ekranda oynatılır; anahtar kelime araması, tarama derinliği, direnç, sinematik mod ve hafızaya müdahale vardır.

## Giriş noktaları
- [main()](main.md): makine panelini açar.
- [mhAni()](mhAni.md): herkesin kendi anılarını yazdığı defter.
- [mhGiris()](mhGiris.md): oyuncu girişi tetikleyicisi; giriş kaydı ve gidilen yer takibi buna bağlıdır, ölüm ve sohbet kendi tetikleyicileriyle kaydedilir.
- [mhCikis()](mhCikis.md): oyuncu çıkışı tetikleyicisi.
- [mhOlum()](mhOlum.md): ölüm tetikleyicisi.
- [mhChat()](mhChat.md): sohbet tetikleyicisi.
- [mhBagla()](mhBagla.md): bakılan kişiyi makineye bağlar.
- [mhKes()](mhKes.md): bağlantıyı keser.
- [mhAcil()](mhAcil.md): bütün bağlantıları keser.

## Ayarlar
Dosyada açıklamalı 25 ayar var; ilk 14 tanesi:
- `SAHIPLER` (`["oyuncuadi"]`): SADECE bu nick makineyi kullanabilir (küçük harf yaz)
- `AYAR.operatorYonetimi` (`false`): false: SADECE SAHIPLER kullanır. true: panelden başkalarına da yetki verilebilir
- `AYAR.operatorler` (`[]`): (operatorYonetimi açıksa) makineyi kullanabilen ek isimler (küçük harf)
- `AYAR.anilarHerkes` (`true`): herkes kendi Karakter Anı Defterini kullanabilsin mi (makine yine sadece sahibin)
- `AYAR.makineSeviye` (`2`): varsayılan makine gücü (1-3); panelden yöneticiler değiştirir
- `AYAR.taramaSn` (`12`): tarama süresi (seviye yükseldikçe kısalır)
- `AYAR.bagKurmaMenzil` (`6`): "Baktığım kişi" ile bağlama menzili
- `AYAR.bagMenzil` (`10`): bağlantı sürerken denek en fazla kaç blok uzaklaşabilir
