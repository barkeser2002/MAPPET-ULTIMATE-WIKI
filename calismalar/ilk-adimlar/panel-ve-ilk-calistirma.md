# İlk adım A1: Paneli aç, ilk scripti çalıştır

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](panel-ve-ilk-calistirma-2.md)

**Süre:** 10 dk · **Gereken:** Mappet kurulu bir dünya, tercihen tek oyunculu bir deneme dünyası · **Sonraki:** [A2](satir-satir-oku.md)

## Script nedir

Script, sunucuya verilen bir iş listesidir: "çalıştıran oyuncuyu bul, ona şu yazıyı gönder". Sen metin olarak yazarsın, Mappet satır satır okuyup uygular. Bu bölümde hiç kod bilmediğin varsayılıyor; her ders bir öncekinin üstüne tek bir yeni şey koyar.

Denemelerini gerçek sunucuda değil, kendi açtığın bir dünyada yap. Orada bozacağın şey yalnızca senin dünyandır.

## Adımlar

1. Oyunda `=` tuşuna bas. Mappet paneli açılır. Açılmıyorsa tuş ayarlarında Mappet bölümüne bak; başka bir modla çakışıyor olabilir.
2. Panelin simgelerinden **Scriptler** (Scripts) bölümünü seç.
3. Listenin üstündeki artı simgesine bas, ad olarak `ilk` yaz ve onayla. Dosya `ilk.js` adıyla oluşur; `.js` kısmını yazmana gerek yok.
4. Sağda hazır bir iskelet görürsün. Hepsini sil ve şunu yaz:

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send("Merhaba!");
}
```

5. Üçgen biçimindeki **çalıştır** simgesine bas. Panel scripti önce kaydeder, sonra çalıştırır.
6. Paneli `Esc` ile kapat ve sohbete bak: `Merhaba!` yazmalı.

Yazıyı görüyorsan ilk scriptin çalıştı.

## Panele girmeden çalıştırma

Aynı işi sohbetten de yapabilirsin; bundan sonraki derslerde en çok bunu kullanacaksın:

```
/mp script exec @s ilk
```

`@s` "komutu yazan kişi" demektir, `ilk` scriptin adıdır. Tek oyunculu dünyada komut için hilelerin açık olması, sunucuda yetkili olman gerekir.
