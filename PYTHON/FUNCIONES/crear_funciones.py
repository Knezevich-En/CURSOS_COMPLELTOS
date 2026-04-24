def saludar(nombre, sexo):
    sexo = sexo.lower()
    if sexo == "masculino":
        adjetivo = "bienvenido"
    elif sexo == "femenino":
        adjetivo = "bienvenida"
    else:
        adjetivo = "bienvenid@"
        
    print(f"{adjetivo} {nombre}, espero que tengas un buen día.")
    
nombre = input("Ingrese su nombre: ")
sexo = input("Ingrese su sexo (masculino/femenino): ")
saludar(nombre, sexo)


#funcion que retorne valores
def crear_contrasena_num(num):
    chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()"
    num_entero = str(num)
    num = int(num_entero[0])
    c1 = num - 2
    c2 = num + 3
    c3 = num 
    contrasena = f"{chars[c1]}{chars[c2]}{chars[c3]}{num*2}"
    return contrasena, num
    
password, num = crear_contrasena_num(5)
print(f"Contraseña generada: {password}, Número utilizado: {num}")