import csv

with open("PYTHON\\ARCHIVOS\\datos.csv") as archivo:
    lector = csv.reader(archivo)
    for fila in lector:
        print(fila)
    