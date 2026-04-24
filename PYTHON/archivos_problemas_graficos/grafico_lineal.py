import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd




df = pd.read_csv("PYTHON\\archivos_problemas_graficos\\datos.csv")

sns.lineplot(x="fecha", y="valor", data=df)
plt.plot("01-09", 45, marker="o", color="red")

plt.show()
