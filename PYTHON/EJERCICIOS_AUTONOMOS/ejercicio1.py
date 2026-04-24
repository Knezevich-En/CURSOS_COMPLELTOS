"""
    Ejercicio 1
Escribir un programa que pregunte el nombre del usuario en la consola y un número entero e imprima por pantalla en líneas distintas el nombre del usuario tantas veces como el número introducido.
"""

nombre = input("Escribe tu nombre: ")
repeticion = int(input("Ingresa un número al azar: "))
print(f"{(nombre + " " + "\n") * repeticion}")