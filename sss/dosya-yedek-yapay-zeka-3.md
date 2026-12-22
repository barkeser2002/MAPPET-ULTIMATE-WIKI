# SSS: Dosya, yedek ve yapay zekâ

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](dosya-yedek-yapay-zeka-2.md) · [sonraki](dosya-yedek-yapay-zeka-4.md)

## Yapay zekâdan iyi sonuç nasıl alırım?

- Tek iş iste. "Bana oyun yap" yerine "sağ tıkla açılan, üç butonlu bir menü yap; ilk buton canı doldursun".
- Nereden çalışacağını yaz: eşyaya sağ tık mı, `player_chat` mı, komut mu. Bunu bilmezse subject'i yanlış seçer.
- Hata çıkınca mesajın tamamını ve scriptin son halini ver.
- "Neden böyle yaptın" diye sor. Açıklayamadığı satır çoğu zaman uydurmadır.

## Yapay zekânın yazdığını nasıl denetlerim?

Çalıştırmadan önce iki dakika ayır:

1. `=>` ya da ters tırnak var mı? Varsa hiç yüklenmez; `let` ile `const` da eski sürümde yüklenmez ([ES5 karşılıkları](../kopya-kagidi/es5-karsiliklari.md)).
2. Tanımadığın her çağrıyı [API özetinde](../ai/api-turkce.txt) ara. Yoksa uydurmadır.
3. Her fonksiyonun başında oyuncu denetimi var mı ([script iskeleti](../rehberler/temeller/script-iskeleti.md))?
4. Döngüsü nasıl duruyor? Bitiş koşulu yoksa çalıştırma.
5. `executeCommand`, `getAllPlayers`, `fill`, `clear` ve `Java.type` geçen satırları tek tek oku: yanlış olduklarında bedelini herkes öder.
6. Önce deneme dünyasında, sonra ikinci bir hesapla dene.

"Çalışıyor" yetmez; ne yaptığını kendi cümlenle anlatabiliyorsan scripti sahiplenmişsindir. Zorlanıyorsan [satır satır okuma dersi](../calismalar/ilk-adimlar/satir-satir-oku.md) tam bunun içindir.

## Scriptimi yapay zekâya ya da herkese açık bir yere yapıştırmak güvenli mi?

Kodun kendisi çoğu zaman sorun değildir, içindekiler olabilir. Yapıştırmadan önce şifreleri, yönetici adlarını, sunucu adresini ve gizli koordinatları genel sözlerle değiştir. Şifre bir kez paylaşıldıysa silmek yetmez, değiştir.
