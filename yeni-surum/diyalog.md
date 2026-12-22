# Yeni sürüm: Diyalog yazı efekti

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Diyalog metinleri harf harf yazılır (saniyede 40 karakter). Yanıt düğmeleri ise metin bittikten sonra gelir; yer baştan ayrılmıştır, bu yüzden düğmeler zıplamaz. Efekt yeni görünümde (`gui.new_look`) çalışır.

```text
+--------------------------------------------+
| Bekçi Ahmet                                |
| Bu kapıdan geçmek için parolayı            |
| bilmen gerek. Biliyor musun?               |
+--------------------------------------------+
| 1. Hayır, bilmiyorum                       |
+--------------------------------------------+
  Boşluk, Enter, tıklama: metni tamamla. 1-9: yanıt seç.
```

Maket: harf harf yazılan metin ve yanıt kısayolları.

## Deneme adımları

1. Bir NPC ile konuş. Metnin harf harf aktığını gör.
2. Tıklayarak ya da Boşluk'a basarak metni hemen tamamla. Yanıt düğmeleri belirmeli.
3. Bir yanıta 1-9 tuşlarıyla bas. Çok yanıtlı bir diyalogda yanıt alanının diyalog sütununun en fazla yüzde 45'ini kapladığını, sığmayan yanıtların kaydırılarak görüldüğünü kontrol et.
4. Ayarlardan `gui.dialogue_typewriter`'ı kapat. Metin anında gelmeli. Açıp tekrar dene.
