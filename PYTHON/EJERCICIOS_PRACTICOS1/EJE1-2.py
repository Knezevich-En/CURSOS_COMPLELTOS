frase = input("Digita una frase y te calculo cuanto tardarias si tuvieras que decirla: ")
palabras_separadas = frase.split(" ")
cantidad_palabras = len(palabras_separadas)

print(f"\nDigiste {cantidad_palabras}, y tardarias {cantidad_palabras/2} segundos en decir la frase")
print(f"\nDalto lo diria en {cantidad_palabras * 100  / 2*1.3} segundos")