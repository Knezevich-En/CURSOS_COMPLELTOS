conjunto = set(["Dato1", "Dato2", "Dato1"])
lista = [1,2,3,4,5]
conjunto1 = frozenset(["dato1", "dato2", "dato3"])
conjunto2 = {conjunto1, "dato4"}
conjunto3 = {conjunto1, "dato5"}

#teoria de conjuntos
conjunto1 = {1,3,5,7}
conjunto2 = {1,3,7}

resultado = conjunto2.issubset(conjunto1)
resultado = conjunto2 <= conjunto1

resultado1 = conjunto2.issuperset(conjunto1)
resultado1 = conjunto2 > conjunto2
print(resultado1)

print(conjunto3)