# Özel alan: Olaylar, tuşlar ve zamanlayıcı

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 3/5 · [önceki](olaylar-ve-tuslar-2.md) · [sonraki](olaylar-ve-tuslar-4.md)

## Örnek: düşme hasarını iptal et

**Varlık: hasar aldı** olayını aç, fonksiyon kutusunu boş bırak:

```javascript
function main(c)
{
    if (c.getValue('damageType') == 'fall')
    {
        c.cancel();
        c.getSubject().send('Düşme hasarı iptal: ' + c.getValue('damage'));
    }
}
```

## Olaylarda dikkat edilecekler

- `entity_damaged`, `entity_attacked` ve `living_knockback` hem başına gelen sen olduğunda hem de yapan sen olduğunda çalışır. Yapan sensen `c.getSubject()` vurduğun varlıktır, sen `c.getObject()` olursun.
- `entity_death` senin öldürdüğün varlık için çalışır, oyuncu öldürünce çalışmaz. `c.getSubject()` ölen varlık, `c.getObject()` sensin. Kendi ölümün için `player_death` kullan.
- `projectile_impact` mermi sana çarpınca çalışır; `c.getSubject()` merminin kendisi, `c.getObject()` sensin. Attığın mermi başkasına çarpınca çalışmaz.
- Sunucu ayarındaki aynı tetikleyici önce çalışır. Orada olay iptal edildiyse özel script çalışmaz.
- Olayın sunucu ayarında adımı olması gerekmez. 1.3.41'den eski sürümlerde şu sekizi, sunucu ayarındaki tetik boşsa çalışmıyordu: `player_death`, `entity_death`, `state_changed`, `projectile_impact`, `living_equipment_change`, `player_open_container`, `player_close_container`, `player_journal`.
- `player_login`, hesabın tanındığı anda çalışır. Bu, oyuna girişten birkaç saniye sonra olabilir.
