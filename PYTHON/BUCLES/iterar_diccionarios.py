diccionario = {
    "nombre": "Arturo",
    "apellido": "Knezevich",
    "edad": "22"
}

for datos in diccionario.items():
    key = datos[0]
    valor = datos[1]
    print(datos)
    print(f"La clave es {key} y su valor es: {valor}")