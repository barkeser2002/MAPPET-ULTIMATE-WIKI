# IMappetQuests.isComplete

[← IMappetQuests](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](isComplete.md)

 c.getSubject().send("You failed the objective... you'll need to retake quest !");
 }


Returns:
true if the quest was removed, false if the quest wasn't even present in these quests.

getIds

java.util.Set<java.lang.String> getIds()



Get all present quests' IDs.

 var quests = c.getSubject().getQuests();
 var ids = quests.getIds();
 var completedAll = true;

 for each (var id in ids)
 {
 if (!quests.isComplete(id))
 {
 completedAll = false;

 break;
 }
 }

 if (completedAll)
 {
 c.getSubject().send("You need to complete all before you can do this...");
 }
