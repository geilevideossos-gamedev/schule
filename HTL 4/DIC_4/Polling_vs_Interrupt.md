# Polling vs. Interrupt

Board: mbed LPC1768, also ein ARM Cortex-M3.
Beide Programme machen das Gleiche:

- **LED1** blinkt alle 300 ms.
- Der **Taster an p14** wird entprellt (20 ms). Jeder Druck schaltet **LED2** um.

| | Polling (`src/main.cpp`) | Interrupt (`interrupt/main.cpp`) |
|---|---|---|
| Wer merkt die Änderung? | Die CPU, sie fragt ständig nach | Die Hardware, sie meldet sich bei der CPU |
| Taster | `DigitalIn`, wird in jeder Schleifenrunde gelesen | `InterruptIn` mit `rise()` und `fall()` |
| Blinken | `Timer`, Zeit wird ständig verglichen | `Ticker`, ruft alle 300 ms `blinken()` auf |
| Entprellen | Zeitstempel `prellZeit` und Vergleich | `Timeout`, wird bei jeder Flanke neu gestartet |
| Hauptschleife | Rechnet ununterbrochen | `sleep()`: CPU schläft bis zum nächsten Interrupt |
| CPU-Last | 100 % | fast 0 % |
| Reaktionszeit | hängt davon ab, wie lang eine Schleifenrunde dauert | fest, ein paar Taktzyklen |

---

## 1. Polling

Beim Polling fragt die CPU selbst immer wieder nach: *„Ist der Taster gedrückt? Sind 300 ms um?"*

```
Endlosschleife:
    jetzt = Timer lesen
    wenn jetzt - letztesBlinken >= 300 ms:
        LED1 umschalten
    pegel = Pin p14 lesen
    wenn pegel sich geändert hat:
        Prellzeit neu starten
    wenn Pegel seit 20 ms gleich und neu:
        bei gedrückt: LED2 umschalten
```

Was dabei im Register passiert:

- `taster` lesen heißt: Die CPU liest das Register **`LPC_GPIO0->FIOPIN`** und schaut Bit 16 an (p14 = Pin **P0.16**).
- `t.elapsed_time()` liest den Zählerstand eines Hardware-Timers.
- Der **Program Counter (PC)** läuft immer nur im Kreis durch die `while (true)`-Schleife. Er springt nie woanders hin.

```
PC:  lesen → vergleichen → lesen → vergleichen → lesen → vergleichen → ...
          (Millionen Mal pro Sekunde, auch wenn nichts passiert)
```

**Vorteile:** einfach, gut nachvollziehbar, kein Problem mit gleichzeitigem Zugriff auf Variablen.
**Nachteile:** Die CPU ist dauernd beschäftigt und verbraucht Strom. Wenn eine Schleifenrunde lange dauert (z. B. wegen `wait`), kommt die Reaktion spät, oder ein kurzer Impuls geht ganz verloren.

---

## 2. Interrupt

Beim Interrupt meldet sich die **Hardware** selbst, sobald etwas passiert. Die CPU unterbricht dann sofort, was sie gerade tut, und führt eine kurze Funktion aus, die **ISR** (Interrupt Service Routine). Danach macht sie genau dort weiter, wo sie aufgehört hat.

```
Start:
    Ticker: alle 300 ms → blinken()
    Taster steigende Flanke → flanke()
    Taster fallende Flanke  → flanke()
    Endlosschleife: schlafen

blinken():   LED1 umschalten
flanke():    20-ms-Timeout (neu) starten → danach pruefen()
pruefen():   wenn Pegel neu und gedrückt → LED2 umschalten
```

Das Entprellen funktioniert so: Jedes Prellen löst eine neue Flanke aus und startet den 20-ms-Timeout **neu**. Erst wenn 20 ms lang Ruhe ist, läuft `pruefen()` wirklich und liest den stabilen Pegel.

### Welche Hardware löst was aus (LPC1768)

| Auslöser | Peripherie | Register | NVIC-IRQ |
|---|---|---|---|
| Taster p14 (P0.16) | GPIO-Interrupt | `IO0IntEnR` / `IO0IntEnF` (Flanke freigeben), `IO0IntStatR` / `IO0IntStatF` (welcher Pin?), `IO0IntClr` (Flag löschen) | `EINT3_IRQn` (Nr. 21), alle GPIO-Interrupts teilen sich diesen |
| `Ticker` und `Timeout` | **TIMER3** (mbed „us_ticker") | Match-Register `MR0` wird auf den nächsten Zeitpunkt gestellt | `TIMER3_IRQn` (Nr. 4) |

`Ticker` und `Timeout` benutzen also **denselben** Hardware-Timer. mbed hält eine Warteschlange, sortiert nach Zeit, und stellt das Match-Register immer auf den nächsten fälligen Termin.

---

## 3. Was in der CPU genau passiert (Cortex-M3)

### Die wichtigen Register

| Register | Aufgabe |
|---|---|
| **R0–R12** | Arbeitsregister für Rechnungen und Variablen |
| **SP (R13)** | Stack Pointer, zeigt auf das obere Ende des Stacks |
| **LR (R14)** | Link Register, Rücksprungadresse nach einem Funktionsaufruf |
| **PC (R15)** | Program Counter, Adresse des **nächsten** Befehls |
| **xPSR** | Status-Flags (Zero, Carry, ...) und die Nummer der gerade laufenden Exception |

Normalerweise erhöht sich der PC einfach nach jedem Befehl um 2 oder 4 Byte. Bei einem Sprung oder Funktionsaufruf wird er neu gesetzt.

### Ablauf eines Interrupts Schritt für Schritt

Beispiel: Der Taster wird gedrückt, während `main` gerade in `sleep()` liegt (oder irgendwo anders).

```
 1. Pegel an P0.16 geht von 0 auf 1
 2. GPIO-Hardware setzt Bit 16 in IO0IntStatR
 3. Weil Bit 16 in IO0IntEnR gesetzt ist → Signal an den NVIC: EINT3 pending
 4. NVIC prüft die Priorität: höher als das, was gerade läuft? → ja
 5. CPU beendet den aktuellen Befehl
 6. HARDWARE (nicht der Code!) sichert 8 Register auf den Stack:
        xPSR, PC, LR, R12, R3, R2, R1, R0
 7. LR bekommt einen Spezialwert (EXC_RETURN, z. B. 0xFFFFFFF9)
 8. CPU liest aus der Vektortabelle die Adresse der ISR:
        Adresse = VTOR + 4 · (16 + 21) = VTOR + 0x94
 9. PC = diese Adresse → die ISR läuft (mbeds Handler → flanke())
10. ISR fertig → Rücksprung mit dem EXC_RETURN-Wert im LR
11. HARDWARE holt die 8 Register wieder vom Stack, also auch den alten PC
12. Das Programm läuft genau dort weiter, wo es unterbrochen wurde
```

Als Bild:

```
main:   ──■──■──■──┐                         ┌──■──■──■──▶
                   │ Register auf Stack      │ Register vom Stack
                   ▼ PC = Vektor[EINT3]      │ PC = alter Wert
ISR:               ■──■──■──■ (flanke) ──────┘
```

- Schritt 5 bis 9 dauern beim Cortex-M3 nur **12 Taktzyklen**. Bei 96 MHz sind das etwa 0,125 µs.
- Die **Vektortabelle** ist eine Liste von Funktionsadressen am Anfang des Speichers: Eintrag 0 = Start-SP, Eintrag 1 = Reset, ..., ab Eintrag 16 die Peripherie-IRQs. mbed kopiert die Tabelle ins RAM, damit `NVIC_SetVector()` zur Laufzeit eigene Handler eintragen kann. Das Register **VTOR** zeigt dann auf diese Kopie.
- Die ISR muss das **Interrupt-Flag löschen**, hier über `IO0IntClr`. Sonst ist der Interrupt sofort wieder pending und die CPU springt endlos in die ISR. mbed erledigt das im Handler automatisch.
- Kommen zwei Interrupts direkt hintereinander, macht der Cortex-M3 **Tail-Chaining**: Er springt direkt von der einen ISR in die nächste, ohne die Register dazwischen zurückzuholen.

### Was `sleep()` macht

`sleep()` führt am Ende den Befehl **`WFI`** (Wait For Interrupt) aus. Der CPU-Takt stoppt, der PC bleibt auf dem Befehl nach `WFI` stehen. Erst ein Interrupt weckt die CPU auf. Sie arbeitet dann die ISR ab und kommt zurück in die Schleife, die sofort wieder `sleep()` aufruft.

```
main:  sleep ─ ─ ─ ─ ─(schläft)─ ─ ─ ─ ─┐       ┌─ sleep ─ ─ ─ ...
                                        ▼       │
ISR:                          TIMER3 → blinken()┘
```

Beim Polling dagegen gibt es keine Pause: Der PC kreist ununterbrochen durch die Schleife.

---

## 4. Regeln für ISRs

- **Kurz halten.** Während eine ISR läuft, wartet alles mit gleicher oder niedrigerer Priorität.
- **Kein `printf`, kein `wait`, kein `new` oder `malloc`** in der ISR. mbed meldet sonst einen Fehler oder das Programm hängt. (wenn man trzd printf used sieht man im Serial Monitar den error  writing to a file during ISR)
- Variablen, die ISR und `main` **gemeinsam** benutzen, sollten `volatile` sein. Sonst behält der Compiler den Wert vielleicht in einem Register und `main` sieht die Änderung nie. (Im Interrupt-Programm wird `stabil` nach dem Start nur noch in der ISR benutzt, deshalb ist es dort egal.)
- Wenn viel Arbeit anfällt: In der ISR nur ein Flag setzen und die eigentliche Arbeit in `main` machen.

---

## 5. Kurz gesagt

- **Polling:** Die CPU fragt ständig nach. Einfach, aber sie verschwendet Zeit und Strom, und die Reaktion hängt von der Schleife ab.
- **Interrupt:** Die Hardware meldet sich selbst. Die CPU sichert automatisch PC und Register, springt über die Vektortabelle in die ISR und macht danach genau dort weiter. Das ist schnell, stromsparend und es geht nichts verloren.


---

## 6. `elapsed_time` und EventQueue (`queue/main.cpp`)

Mit der mbed-Methode **`elapsed_time()`** und einer **`EventQueue`** kann man das Prellen lösen, ohne das nervige `attach`. Es gibt keinen `Ticker` und keinen `Timeout` mehr.

```
Start:
    Timer starten
    Queue: alle 300 ms → blinken()
    Taster steigende Flanke → flankeRauf()
    Taster fallende Flanke  → flankeRunter()
    Queue abarbeiten, für immer

flankeRauf()   (ISR):  gedrueckt() in die Queue legen
flankeRunter() (ISR):  losgelassen() in die Queue legen

gedrueckt():
    jetzt = Timer lesen
    wenn jetzt - letzteFlanke >= 20 ms:
        LED2 umschalten
    letzteFlanke = jetzt

losgelassen():
    letzteFlanke = Timer lesen
```

### Was die Queue macht

Die `EventQueue` ist eine Warteschlange mit Funktionsaufrufen. Die ISR legt nur einen Auftrag hinein (`queue.call(...)`) und ist sofort fertig. `main` holt die Aufträge mit `queue.dispatch_forever()` nacheinander heraus und führt sie aus.

```
Taster  ──▶  ISR flankeRauf()  ──▶  [ Queue: gedrueckt ]  ──▶  main führt gedrueckt() aus
             (ein paar Takte)                                 (normaler Thread, kein ISR)
```

- Das ist genau die Regel aus Abschnitt 4: **In der ISR nur ein Flag setzen, die Arbeit in `main` machen.** Hier ist das „Flag“ der Eintrag in der Queue.
- Weil `gedrueckt()` nicht mehr in der ISR läuft, wären dort sogar `printf` oder `wait` erlaubt.
- `queue.call_every(300ms, blinken)` ersetzt den `Ticker`. Die Queue ruft `blinken()` selbst alle 300 ms auf.
- Ist die Queue leer, wartet `dispatch_forever()`. Der RTOS-Idle-Thread schickt die CPU dann mit `sleep()` schlafen, die CPU-Last bleibt also fast 0 %.

### Wie das Entprellen mit `elapsed_time` funktioniert

Jede Flanke, egal ob rauf oder runter, speichert ihre Zeit in `letzteFlanke`. Eine steigende Flanke zählt nur dann als Tastendruck, wenn davor **mindestens 20 ms Ruhe** war.

```
Taster:  ___|‾|_|‾‾‾‾‾‾‾‾‾‾‾‾‾‾|_|‾|_______
            ↑ ↑ ↑              ↑ ↑ ↑
            │ └─┴─ < 20 ms seit letzter Flanke → ignoriert
            └───── > 20 ms Ruhe davor → LED2 umschalten
                               └─┴─┴─ Loslassen: nur Zeit merken, Prellen ignoriert
```

| | Interrupt (Abschnitt 2) | elapsed_time + Queue |
|---|---|---|
| Blinken | `Ticker.attach` | `queue.call_every` |
| Entprellen | `Timeout` bei jeder Flanke neu starten | Zeitstempel vergleichen |
| Wann schaltet LED2? | 20 ms **nach** der letzten Flanke | **sofort** beim ersten Kontakt, danach 20 ms Sperre |
| Wo läuft die Arbeit? | in der ISR | in `main` (Queue) |

> `taster.rise(queue.event(gedrueckt))` aus der mbed-Doku geht mit dieser mbed-Version nicht (Fehler „F must be TriviallyCopyable“). Deshalb gibt es die zwei kleinen ISRs `flankeRauf()` und `flankeRunter()`, die nur `queue.call(...)` machen.

---

## 7. Klassen mit `.h`-Dateien (`klassen/`)

Das Ganze mit **Klassen** und `.h`-Dateien aufgebaut ist die Musterlösung. Es funktioniert genau wie in Abschnitt 6, nur aufgeteilt:

| Datei | Inhalt |
|---|---|
| `Led.h` / `Led.cpp` | Klasse `Led`: eine LED, die man umschalten oder blinken lassen kann |
| `Taster.h` / `Taster.cpp` | Klasse `Taster`: Pin, Timer, entprellen, beim Drücken eine `aktion` ausführen |
| `main.cpp` | Objekte anlegen und die Queue starten |

In der `.h`-Datei steht **was** eine Klasse kann (Deklaration), in der `.cpp`-Datei steht **wie** sie es macht (Definition). `#ifndef` / `#define` / `#endif` sorgen dafür, dass eine `.h` nicht doppelt eingebunden wird.

```
Klasse Led:
    privat:   ausgang (DigitalOut)
    öffentlich:
        umschalten():           ausgang umdrehen
        blinken(queue, takt):   Queue soll alle takt → umschalten()

Klasse Taster:
    privat:   eingang (InterruptIn), queue, Timer, letzteFlanke, aktion
    Konstruktor(pin, queue, aktion):
        Timer starten
        steigende Flanke → flankeRauf()
        fallende Flanke  → flankeRunter()
    flankeRauf() / flankeRunter():   wie in Abschnitt 6, Arbeit in die Queue legen
    gedrueckt():                     wenn >= 20 ms Ruhe → aktion() ausführen

main:
    led1, led2 anlegen
    led1 blinkt alle 300 ms
    taster an p14, aktion = led2.umschalten
    Queue abarbeiten, für immer
```

### Warum das besser ist

- **Wiederverwendbar:** Ein zweiter Taster ist eine einzige neue Zeile, z. B. `Taster taster2(p15, queue, ...)`. Jeder Taster hat seinen eigenen Timer und seine eigene `letzteFlanke`. Mit globalen Variablen müsste man alles doppelt schreiben.
- **Der Taster weiß nicht, was er schaltet.** Er bekommt nur eine `aktion` (`Callback`) übergeben. Ob das eine LED, ein Motor oder ein Zähler ist, entscheidet `main`.
- **Gekapselt:** `letzteFlanke`, der Timer und die ISRs sind `private`. Von außen kann niemand sie aus Versehen ändern.
- **Übersichtliches `main`:** Dort steht nur noch, *was* das Programm macht, nicht *wie*.

`callback(this, &Taster::flankeRauf)` ist nötig, weil eine Methode immer zu einem Objekt gehört. `this` sagt mbed, **welcher** Taster gemeint ist.
