import funciones_buenas.modulo_saludar as m_saludar
import sys


from funciones_buenas.modulo_saludar import saludar, saludar_raro

saludo = saludar("María")
saludo_raro = saludar_raro("Juan")
print(saludo)
print(saludo_raro)

print(dir(m_saludar))

print(m_saludar.__name__)


print(sys.path)
