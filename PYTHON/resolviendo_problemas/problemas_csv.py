import pandas as pd

df = pd.read_csv("PYTHON\\resolviendo_problemas\\datos.csv")
#df["edad"] = df["edad"].astype(int)


#REEMPLAZAR DATOS X
#df["edad"] = df["edad"].replace(40, 45, inplace=True)
print(df)

df = df.dropna()
print(df)

#ELIMINAR FILAS REPETIDAS
df = df.drop_duplicates()
print(df)

#CREAR UN CSV LIMPIO
df.to_csv("PYTHON\\resolviendo_problemas\\datos_limpios.csv", index=True)