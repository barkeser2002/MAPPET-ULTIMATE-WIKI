# Özel alan: Eşyaya, bloğa ve sunucu ayarına koyma

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](esyaya-koyma-2.md)

Kendi scriptini eşyaya, tetikleyici bloğuna, NPC'ye, bölgeye ya da sunucu ayarına bağlama.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

1. Scripti koyacağın yerin **Tetikleyici düzenleyici** penceresini aç. Eşya için: [scriptli eşyalar](../rehberler/esya-tetikleyici/index.md).
2. Listeye sağ tıkla, **Tetikleyici ekle...** ve ardından **Kişisel script tetikleyicisi ekle** seç.
3. **Script'lerimden seç** düğmesine bas ve scripti seç. Listede yalnız kendi scriptlerin vardır.
4. İstersen **Fonksiyon** alanına fonksiyon adını yaz. Boş kalırsa `main` çalışır.
5. İstersen **Özel veri** alanına değer yaz, örneğin `{guc:8}`. Script bunu `c.getValue` ile okur.

Eşyadan çalışan bir script:

```javascript
function main(c)
{
    var guc = Number(c.getValue("guc")) || 4;

    c.getSubject().send("Bu eşyanın gücü: " + guc);
}
```

Hangi tetikleyicinin hangi değerleri verdiği, ortak scripttekiyle aynıdır: [eşya tetikleyicileri](../rehberler/esya-tetikleyici/tetikleyici-degerleri.md), [sunucu tetikleyicileri](../kopya-kagidi/tetikleyiciler.md).
