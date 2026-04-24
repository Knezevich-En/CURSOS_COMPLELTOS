"""
Ejercicio 9
Escribir un programa que pregunte al usuario la fecha de su nacimiento en formato dd/mm/aaaa y muestra por pantalla, el día, el mes y el año. Adaptar el programa anterior para que también funcione cuando el día o el mes se introduzcan con un solo carácter.
"""

fecha = input("Ingrese su fecha de nacimiento (dd/mm/aaaa): ")
fecha_separada = fecha.split("/")
dia = fecha_separada[0]
mes = fecha_separada[1]
year = fecha_separada[2]
print("Día:", dia)
print("Mes:", mes)  
print("Año:", year)