# FALTO EL PROFE Y LOS PIBES ARAMARAN LA CLASE
# NOMBRE Y EDEAD DE COMPANEROS QUE FUERON A CLASE
# NECESITAMOS ELEGIR QUIEN SER AL PROFESOR EL QUE TENGA MAYOR EDAD Y EL ASISTENTE QUIEN TENEA MENOR EDAD


def obtener_companeros(cantidad):
    companeros = []
    for i in range(cantidad):
        nombre = input("Ingrese el nombre del compañero: ")
        edad = int(input("Ingrese la edad del compañero: "))
        companeros.append((nombre, edad))
    companeros.sort(key=lambda x: x[1])  # Ordenar por edad
    profesor = companeros[-1][0]  # El último es el de mayor edad
    asistente = companeros[0][0]  # El primero es el de menor edad 
    return profesor, asistente



cantidad_companeros = int(input("Ingrese la cantidad de compañeros: "))

profesor, asistente =  obtener_companeros(cantidad_companeros)
print(profesor)
print(asistente)