# IScriptEvent.scheduleScript

[← IScriptEvent](index.md) · [← Master](../../wiki.md)

scheduleScript(int delay)

default void Schedule execution of the same script (with same function)
given ticks forward.

---

scheduleScript(int delay,

void java.util.function.Consumer<IScriptEvent> consumer)
Schedule a function (instead of script).

---

scheduleScript(int delay,

void jdk.nashorn.api.scripting.ScriptObjectMirror function)
Schedule a JavaScript function (instead of script).

---

scheduleScript(java.lang.String function, int delay)

default void Schedule execution of the same script with given function
given ticks forward.

---

scheduleScript(java.lang.String script,
java.lang.String function, int delay)

void Schedule execution of given script with specific function given
ticks forward.
