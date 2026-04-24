def sumar_dos_numeros():
    while True:
        num1 = input(f"Ingrese el valor del numero 1: ")
        num2 = input(f"Ingrese el valor del numero 2: ")
        try:
            resultado = int(num1) + int(num2)
            break
        except:
            print("Error: Debe ingresar un numero")
        else:
            break
        finally:
            print("Fin del programa")
            
    return resultado

print(sumar_dos_numeros())