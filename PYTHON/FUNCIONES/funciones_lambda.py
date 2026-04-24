

numeros = [1, 2, 3, 4, 5]
#creando una funcion lamba
multiplicar = lambda x: x * 2

print(multiplicar(5)) #salida: 10


#funcion comun
def es_par(num):
    if num % 2 == 0:    
        return True 

numeros_pares = filter(es_par, numeros)

mejorara_pares = filter(lambda x: x % 2 == 0, numeros)
print(list(numeros_pares)) #salida: [2, 4]
print(list(mejorara_pares)) #salida: [2, 4]
