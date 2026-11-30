#angabe
G = [
    [2, 4, 1, 3, 4],
    [3, 2, 1, 5, 4],
    [3, 2, 5, 5, 2],
    [3, 4, 4, 6, 5],
    [4, 5, 4, 6, 6]
]

#dijkstra algo impli
from heapq import heappop, heappush #nimmt kleinstes element, fügt element sortiert ein

def dijkstra(G):
    zeilen, spalten = len(G), len(G[0])
    s = (0, 0)  #starts
    ziel = (4, 4)  #ziel
    d = [[float('inf')] * spalten for _ in range(zeilen)]
    d[s[0]][s[1]] = G[0][0]  #distanz
    p = [[None] * spalten for _ in range(zeilen)] #vorgenger

    Q = [] #prioque
    heappush(Q, (G[0][0], s))  

    #nur oben, unten, links, rechts und nicht diagonal
    richtungen = [(-1, 0), (1, 0), (0, -1), (0, 1)]

    while Q:
        a_kosten, (x, y) = heappop(Q)
        if (x, y) == ziel:
            break
        for dx, dy in richtungen:  #nachbar check
            nx, ny = x + dx, y + dy
            if 0 <= nx < zeilen and 0 <= ny < spalten:  
                n_kosten = a_kosten + G[nx][ny]
                if n_kosten < d[nx][ny]:  
                    d[nx][ny] = n_kosten
                    p[nx][ny] = (x, y)  
                    heappush(Q, (n_kosten, (nx, ny)))

    #gesamtkosten und pfat checken
    gesamt_kosten = d[ziel[0]][ziel[1]]
    pfad = []
    schrit = ziel
    while schrit is not None:
        pfad.append(schrit)
        schrit = p[schrit[0]][schrit[1]]
    pfad.reverse()  
    return gesamt_kosten, pfad

kosten, weg = dijkstra(G)

#output
print("Gesamtkosten:", kosten)
print("Weg:", " -> ".join(map(str, weg)))
