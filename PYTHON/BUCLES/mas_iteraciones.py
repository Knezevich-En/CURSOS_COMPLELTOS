frutas = ["manzana","cereza","banana","sandia","granada"]

cadena = "Hola soy Arturo"

numeros = [2,3,4,5,6]

for fruta in frutas:
    if fruta == "cereza":
        continue
    print(f"Me gusta comer una {fruta}")
    
for fruta in frutas:
    if fruta == "sandia":
        break
    print(f"Me gusta comer una {fruta}")
    
print("Bucle terminado")

for fruta in frutas:
    if fruta == "sandia":
        break
    print(f"Me gusta comer una {fruta}")
else: 
    print("Bucle terminado")
    
    
for letra in cadena:
    print(letra)
    
numeros_duplicados = [x*2 for x in numeros]

print(numeros_duplicados)