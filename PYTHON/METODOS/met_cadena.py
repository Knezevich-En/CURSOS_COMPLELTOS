cadena1 = "HOLA SOY ARTURO"
cadena2 = "Bienvenido Maquinola"


# dir() > devuelve la lista de atributos validos del objeto pasado
print(dir(cadena1))
# .upper() > convierte a mayus
print(cadena1.upper())
# .lower() > convierte a minus
print(cadena1.lower())
# .capitalize() > primera en mayus
print(cadena1.capitalize())
# .find("a") > buscamos una cadena en otra cadena posicion, si no hay devuelve -1
print(cadena1.find("a"))
# .index("a") > similar a .find pero devuelve una excepcion error
print(cadena1.index("a"))
# .isnumeric()
print(cadena1.isnumeric())
# .isalpha()
print(cadena1.isalpha())
# .count("HOLA") DEVUELVE LA CANTIDAD DE COINCIDENCIAS
print(cadena1.count("HOLA"))
# len(cadena1) > cuenta cuantos caracteres tiene una cadena
print(len(cadena1))

# .startswith("H") 
print(cadena1.startswith("H"))
# .endswith("O")
print(cadena1.endswith("O"))
# .replace("HOLA", "Hola")
print(cadena1.replace("HOLA", "Hola"))
# .split(",")
print(cadena2.split(" "))

