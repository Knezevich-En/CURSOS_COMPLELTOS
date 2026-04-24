with open("PYTHON\\ARCHIVOS\\texto_arturo.txt", "w", encoding="utf-8") as archivo:
    #archivo.write("Hola, este es un texto de prueba.")
    archivo.writelines(["Hola, este es un texto de prueba.\n", "Esta es la segunda línea.\n", "Y esta es la tercera línea.\n"])