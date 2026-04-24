datos = [("Juan", 25), ("Ana", 30), ("Pedro", 20)]

#Ordenar por nombre
datos_ordenados = sorted(datos, key=lambda x: x[0])
print("Datos ordenados por nombre:")
print(datos_ordenados)
for nombre, edad in datos_ordenados:
    print(f"{nombre}: {edad} años")

# Ordenar por edad
datos_ordenados_edad = sorted(datos, key=lambda x: x[1])
print("\nDatos ordenados por edad:")
print(datos_ordenados_edad)
for nombre, edad in datos_ordenados_edad:
    print(f"{nombre}: {edad} años")