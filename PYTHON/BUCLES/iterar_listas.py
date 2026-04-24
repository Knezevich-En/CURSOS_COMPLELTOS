animales = ["perro","gato","loro","tortuga","pez"]
numeros = [10,54,21,34,32]
num_productos = []
indices = []
valores = []

for animal in animales:
    print("El valor de la variable animal es:", animal)
    print(type(animal))
    
for num in numeros:
    num_productos.append(num*2)
    print(f"El resultado es: {num*2}")


print(num_productos)
print(len(animales)==len(numeros))

#ITERAR 2 LISTAS DEL MISMO RANGO
for animal, numero in zip(animales, numeros):
    print(f"Recorriendo lista 1: {animal}")
    print(f"Recorriendo lista 2: {numero}")


for num in range(5, 10):
    print(f"El numero es: {num}")
    
# Forma no optima de recorrer una lista
for num in range(len(numeros)):
    print(f"El elemento es {numeros[num]} y la posicion es {num}")
    
    
# Forma correcta - num se convierte en una tupla num[0] indice, num[1] valor
for num in enumerate(numeros):
    indices.append(num[0])
    valores.append(num[1])
    print(num)
    print(f"El valor es {num[1]} y la posicion es {num[0]}")
else:
    
    print("El bucle termino\n")
print(f"La lista de indices es {indices}.")
print(f"La lista de valores es {valores}.")