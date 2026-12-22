# ceo_rulet_tek.js — kaybet() (satır 473)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kaybet.md)

```javascript
            uc.get('status').label('§cAAAAA! §7Oyuncu yerde, tavuk uzayda • '+Math.floor(progress*200)+' UI km');
            if(progress===1){text(g,'Hoscakal o/ • Bir dahaki sefere Evet de!',224,103,GOLD);uc.get('status').label('§fHoscakal o/ §7Poster odulun sende kaldi.');if(frame===89){particles(pl,'fireworksSpark',30);sound(pl,'minecraft:entity.firework.blast',1);}}
        }
        uc.sendToPlayer();if(frame<105)cx.scheduleScript(2,tick);else finished=true;
    }
    c.scheduleScript(2,tick);
}
```
