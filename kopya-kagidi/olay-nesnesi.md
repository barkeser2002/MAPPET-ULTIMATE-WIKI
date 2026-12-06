# Kopya kâğıdı: Olay nesnesi (c)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](olay-nesnesi-2.md)

Mappet seçilen fonksiyonu tek argümanla çağırır: olay nesnesi `c` ([IScriptEvent](../api/IScriptEvent/index.md)). Anlatımı: [script iskeleti](../rehberler/temeller/script-iskeleti.md).

## Çağrılar

| Çağrı | Verdiği |
| --- | --- |
| `c.getSubject()` | Olayı tetikleyen varlık. Boş gelebilir, oyuncu olmayabilir. |
| `c.getObject()` | Karşı taraf: hasarda saldıran, tıklamada tıklanan. Çoğu olayda `null`. |
| `c.getPlayer()` | Subject ya da object oyuncuysa o oyuncu, değilse `null`. |
| `c.getNPC()` | Subject ya da object Mappet NPC'siyse o, değilse `null`. |
| `c.getWorld()` | Olayın geçtiği dünya. |
| `c.getServer()` | Sunucu: bütün oyuncular, sunucu state'i, öteki dünyalar. |
| `c.getValue("ad")` | Tetikleyicinin gönderdiği değer; yoksa `null`. |
| `c.setValue("ad", deger)` | Değer koyar. Zamanlanan çağrı, zamanlandığı andaki değerleri görür. |
| `c.getValues()` | Bütün değerler (Java `Map`). |
| `c.cancel()` | Olayı iptal eder: mesaj gizlenir, hasar silinir, blok kırılmaz. |
| `c.send("...")` | Sohbete, çevrimiçi herkese yazar. |
| `c.executeCommand("...")` | Komutu sunucu yetkisiyle çalıştırır; 0 dönerse başarısız. |
| `c.scheduleScript(...)` | Gecikmeli çağrı, bkz. [zamanlama](zamanlama.md). |
| `c.getScript()`, `c.getFunction()` | Çalışan scriptin ve fonksiyonun adı. |
