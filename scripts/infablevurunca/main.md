# infablevurunca.js — main() (satır 2)

[← infablevurunca.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c){var a=c.getSubject();var b=c.getObject();if(!a||!b)return;if(a.getName()==="infable"){var n=b.getName();c.executeCommand("/effect "+n+" ebwizardry:transience 99999 255 true");c.executeCommand("/effect "+n+" minecraft:slowness 999999 2");c.executeCommand("/effect "+n+" minecraft:wither 999999 2");c.executeCommand('/tellraw '+n+' {"text":"Bu effectleri silemezsin!","color":"dark_red"}')}}
```
