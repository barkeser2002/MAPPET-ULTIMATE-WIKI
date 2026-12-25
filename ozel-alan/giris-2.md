# Özel alan: Giriş ve izinler

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](giris.md)

## Hangi bölüm hangi izni ister

Özel alan için yeni bir izin ya da rol yoktur. Ortak panelde neye iznin varsa özel alanda da o açılır. İzin adları [Güvenlik panelindeki](../yenilikler/paket-guvenlik/guvenlik-paneli.md) adlardır.

| Bölüm | Gereken izin |
| --- | --- |
| **Script'ler**, **Tuşlar** | Scriptler |
| **HUD'lar** | HUD'lar |
| **Arayüzler** | Arayüz düzenleyici |
| **Paylaşılanlar** | Yukarıdaki üç izinden biri |
| **Depo**, **Morph yedekleri** | Panel erişimi |
| **Özel ayarlar** ve başkalarının alanları | Yalnız kurucular |

Scripti alanın dışına koymak için ikinci bir izin gerekir:

| İş | Gereken izin |
| --- | --- |
| Kendi scriptini eşyaya koymak | Scriptler ve Scriptli eşyalar |
| Kendi scriptini sunucu ayarına koymak | Scriptler ve Sunucu ayarları |

Blok, NPC ve bölge için gereken izinler [eşyaya koyma](esyaya-koyma.md) sayfasındadır.

**Depo** dışında, iznin olmayan bölüm soldaki listede görünmez. Aradığın bölüm yoksa sunucu sahibinden o izni iste.

## İzin geri alınırsa

- Scriptler izni alınınca bütün özel scriptlerin durur. Eşyalardaki ve sunucu ayarlarındaki özel scriptlerin de çalışmaz.
- HUD'lar izni alınınca ekrandaki özel HUD'ların kalkar.
- Arayüz düzenleyici izni alınınca açık olan özel arayüzün kapanır.
- Dosyalar silinmez. İzin geri gelince hepsi yerindedir.

Sonraki adım: [ilk script](ilk-script.md).
