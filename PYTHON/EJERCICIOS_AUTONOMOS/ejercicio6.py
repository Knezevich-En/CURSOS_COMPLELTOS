"""
Ejercicio 6
Escribir un programa que pida al usuario que introduzca una frase en la consola y una vocal, y después muestre por pantalla la misma frase pero con la vocal introducida en mayúscula.
"""

frase = input("Escriba una frase: ")
vocal = input("Ingresa una vocal: ")

num_coincidencias = frase.count(vocal)
frase_modificada = frase.replace(vocal, vocal.upper())

print(f"La frase es {frase}, la vocal ingresada es {vocal},\n Hay {num_coincidencias} coincidencias respescto a {vocal}")
print(f"\n{frase_modificada}")