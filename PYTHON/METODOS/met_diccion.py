diccionario = {
    "nombre" : "Arturo",
    "Apellido" : "Knezevich",
    "edad" : 22
}
# keys() devuelve las claves
# get("nombre") devuelve el valor de una clave
# pop elimina un elemento
# items para iterar el dict
claves = diccionario.keys()
valor = diccionario.get("Apellido")
diccionario.pop("edad")
#diccionario.clear()
#diccionario.pop("nombre", "Apellido")
diccionario_iterable = diccionario.items()
print(diccionario_iterable)