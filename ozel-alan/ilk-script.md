# Özel alan: İlk script

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](ilk-script-2.md)

Kendi alanında ilk scripti yazıp çalıştırma. Kod, ortak panelde yazdığınla aynıdır: aynı `c`, aynı `mappet`, aynı `Java.type`.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

1. `O` tuşuyla alanı aç, soldan **Script'ler** bölümünü seç.
2. Listenin üstündeki artı simgesine bas ve bir ad yaz, örneğin `ilk`.
3. Dosya, ortak panelin hazır iskeletiyle açılır. İçini şununla değiştir:

```javascript
function main(c)
{
    var s = c.getSubject();

    s.send('Merhaba ' + s.getName());
}
```

4. Üçgen biçimindeki çalıştır simgesine bas. Editör scripti kaydeder ve `main` fonksiyonunu çalıştırır.
5. Alanı kapat, sohbete bak.

Scripti sohbetten de başlatabilirsin. İkinci satır başka bir fonksiyonu çağırır:

```
/alan calistir ilk
/alan calistir ilk selamla
```

Bir script klasördeyse adı klasörüyle yazılır: `/alan calistir deneme/ilk`.

Hiç script yazmadıysan önce [ilk adımlar](../calismalar/ilk-adimlar/index.md) derslerine bak; oradaki kodlar burada da çalışır.
