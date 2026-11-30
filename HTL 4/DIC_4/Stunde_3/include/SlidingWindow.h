#ifndef SLIDINGWINDOW_H
#define SLIDINGWINDOW_H
#define FENSTER_MAX 100

struct Fenster
{
    float werte[FENSTER_MAX];
    int index;   
    int anzahl;   
    int groesse; 
};

void  fensterInit(Fenster &f, int groesse);
void  fensterSetGroesse(Fenster &f, int groesse);
float fensterNeuerWert(Fenster &f, float wert);

#endif
