import pandas as pd

df = pd.read_csv("PYTHON\\ARCHIVOS\\datos.csv")
df2 = pd.read_csv("PYTHON\\ARCHIVOS\\datos.csv")
#obtener datos de una columna
nombres = df["nombre"]
print(nombres)

print(f"\nDataframe Ordenado por Indices: \n")
print(df)    

df_ordenado_edad = df.sort_values("edad")
print(f"\nDataframe Ordenado por Edad: \n")
print(df_ordenado_edad) 

df_ordenado_ciudad = df.sort_values("ciudad")
print(f"\nDataframe Ordenado por Ciudad: \n")
print(df_ordenado_ciudad) 

#CONCATENANDO 2 DF

df_concatenado = pd.concat([df, df2])
print(f"\nDataframe Concatenado: \n")
print(df_concatenado)

#ACCEDIENDO A LA PRIMERA FILA CON HEAD()
print(f"\nPrimera Fila: \n")
print(df.head(1))

#ACCEDIENDO A LA ULTIMA FILA CON TAIL()
print(f"\nUltima Fila: \n")
print(df.tail(1))

#CANTIDAD DE FILAS Y COLUMANAS

print(f"\nCantidad de Filas y Columnas: \n")
print(df.shape)

#ACCEDER A UNA FILA EN ESPECIFICO
print(f"\nFila 2: \n")
print(df.iloc[1])

#ACCEDER A UNA COLUMNA EN ESPECIFICO
print(f"\nColumna Nombre: \n")
print(df.loc[:, "nombre"])

#ACCEDER A UNA FILA Y COLUMNA EN ESPECIFICO
print(f"\nFila 2, Columna Nombre: \n")
print(df.loc[1, "nombre"])

#INFORMACION DF
print(df.info())

#ESTADISTICAS
print(df.describe())

#N FILAS y 1 columna 
print(df.loc[:, "nombre"]) 

#FILAS MAYORES A 20
print(df[df["edad"] > 30])