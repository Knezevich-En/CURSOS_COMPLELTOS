nombres = ["Juan", "Maria", "Pedro", "Ana"]
apellidos = ["Perez", "Gomez", "Rodriguez", "Lopez"]

with open("PYTHON\\resolviendo_problemas\\nombres_apellidos.txt", "w") as archivo:

    archivo.writelines((f"Nombre: {n}\nApellido: {a}\n---------------\n") for n, a in zip(nombres, apellidos))