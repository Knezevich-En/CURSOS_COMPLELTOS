#creando una funcion que devuelva los numeros primos desde 0 hasta un numero dado por el usuario

def es_primo(num):
    numeros_primos = []
    for i in range(2, num-1):
        if num % i == 0:
            return False
        return True

def primos_hasta_numero(num):
    primos = []
    for i in range(3, num):
        resultado = es_primo(i)
        if resultado == True:
            primos.append(i)
    return primos

numero = int(input("Ingrese un numero: "))
resultado = primos_hasta_numero(numero)
print(resultado)


