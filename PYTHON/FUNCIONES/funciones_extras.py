#def frase(nombre, apellido, adjetivo):
#    return f"{adjetivo} {nombre} {apellido}, espero que tengas un buen día."
#frase_completa = frase("Juan", "Pérez", "Hola")
#print(frase_completa)


# PARAMETROS OPCIONALES
def frase(nombre, apellido, adjetivo="Hola"):
    
    return f"{adjetivo} {nombre} {apellido}, espero que tengas un buen día."

frase_completa = frase("Juan", "Pérez", adjetivo="inteligente")
print(frase_completa)