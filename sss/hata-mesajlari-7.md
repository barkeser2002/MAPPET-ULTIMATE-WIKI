# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 7/8 · [önceki](hata-mesajlari-6.md) · [sonraki](hata-mesajlari-8.md)

## Scriptten içerik kurarken

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

Mappet bu işlerde kendi İngilizce hatalarını verir. Aşağıda `x` yerine senin yazdığın ad gelir; `event` yerine `function`, `UI`, `HUD`, `dialogue` ya da `video` da yazabilir.

| Mesaj | Çözüm |
| --- | --- |
| `There is no script "x"` | Script adı yanlış ya da script henüz yok. Adı panelden kopyala. Tetik adımındaki event ve diyalog da önceden var olmalıdır. |
| `There is already the event "x". Use set() to replace it` | `create` dolu bir ada yazmaz. Kurulum scriptinde `create` yerine `set` kullan. |
| `There is no event folder "x". Create it first: createFolder("x")` | Klasör kendiliğinden açılmaz. Kaydetmeden önce `createFolder("x")` çağır; klasör varsa bir şey bozulmaz. |
| `addScript() needs "key": a name of this block in the trigger, so that running the script again replaces it instead of adding one more` | Adıma bir `key` ver: `{key: "market_giris", script: "market"}`. |
| `A script block has no field "x". Fields: script, function, data, key, type, frequency, temporary` | Alan adı yanlış yazılmış; mesajın sonu geçerli alanları sayar. |
| `The event "x" is open in the dashboard of x: it can't be changed until it is closed` | İçerik panelde birinin önünde açık; mesajda o kişinin adı yazar. Kapatınca scripti yeniden çalıştır. |
| `Content can't be given inline code ("x"). Put the code into a script and use the script's name` | Script, içeriğe kod metni ekleyemez. Kodu bir scripte koy, içeriğe o scriptin adını yaz. |
