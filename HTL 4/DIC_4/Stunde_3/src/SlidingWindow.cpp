#include "SlidingWindow.h"

static int begrenzen(int groesse)
{
    if (groesse < 1) groesse = 1;
    if (groesse > FENSTER_MAX) groesse = FENSTER_MAX;
    return groesse;
}

void fensterInit(Fenster &f, int groesse)
{
    f.groesse = begrenzen(groesse);
    f.index = 0;
    f.anzahl = 0;
}

void fensterSetGroesse(Fenster &f, int groesse)
{
    groesse = begrenzen(groesse);
    if (groesse == f.groesse) {
        return;                   
    }
    fensterInit(f, groesse);      
}

float fensterNeuerWert(Fenster &f, float wert)
{
    f.werte[f.index] = wert;
    f.index = (f.index + 1) % f.groesse;  

    if (f.anzahl < f.groesse) {
        f.anzahl++;
    }

    float summe = 0;
    for (int i = 0; i < f.anzahl; i++) {
        summe += f.werte[i];
    }
    return summe / f.anzahl;
}
