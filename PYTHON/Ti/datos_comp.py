lista = ["LUCAS","ARTURO KNEZEVICH",True,12,23];
nombre = input("Ingrese su nombre: ")

#nombre_separado = nombre.split(" ")
tupla = ("LUCAS","KNEZEVICH",True,12,23);


lista[0] = "MAQUIANOLA"

#creando un set, no almacena datos repetidos
conjunto = {"LUCAS","ARTURO KNEZEVICH",True,12,23}

conjunto.add("Knezevich")

#CREANDO UN dict key : value
diccionario = {
    'nombre':"Arturo",
    'apellido':"Knezevich",
    'estado':True,
    'altura':1.80
}

conjunto_nuevo = set(["Arturo", "Knezevich", 12, 25, "O-"])

print(conjunto_nuevo)
#print(conjunto[0]) no se puede acceder a un elemento
diccionario_nuevo = dict(nombre="Arturo", apellido="Knezevich", estado=True, altura=1.80)
print(diccionario_nuevo.keys())