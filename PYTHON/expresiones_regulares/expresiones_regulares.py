import re

texto = '''
Hola mundo
mi numero de telefono es 312 345 6789
mi correo es [EMAIL_ADDRESS]
'''
resultado = re.findall("312", texto)


resultado2 = re.findall(r"\d", texto)

resultado3 = re.findall(r"\W", texto)
print(resultado3)