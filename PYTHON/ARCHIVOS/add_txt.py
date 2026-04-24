with open("PYTHON\\ARCHIVOS\\texto_arturo.txt", "a", encoding="utf-8") as archivo:
    #archivo.write("Hola, este es un texto de prueba.")
    archivo.writelines(["\nPROBANDO AGREGAR ARCHIVO SIN SOBREESCRIBIRLO\n", "Esta es la cuarta línea.\n", "Y esta es la quinta línea.\n"])