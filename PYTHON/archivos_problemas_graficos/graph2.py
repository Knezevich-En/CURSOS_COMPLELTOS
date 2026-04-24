import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd




df = pd.read_csv("PYTHON\\archivos_problemas_graficos\\datos2.csv")

sns.barplot(x="fuente", y="ingresos", data=df)
total_ingresos = df["ingresos"].sum()

print(total_ingresos)

plt.show()
