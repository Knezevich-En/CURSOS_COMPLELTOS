#include<stdio.h>

#define tarifa1 1.2
#define tarifa2 1.0
#define tarifa3 0.9

int main(){
    float consumo_electrico;
    printf("Ingrese el valor del consumo electrico: ");
    scanf("%f", &consumo_electrico);

    if (consumo_electrico < 1000)
    {
        printf("El valor de su tarifa es: %.1f", tarifa1);
    } else if (consumo_electrico >= 1000 && consumo_electrico <= 1850)
    {
        printf("El valor de tarifa es: %.1f", tarifa2);
    }else{
        printf("El valor de tarifa es: %.1f", tarifa3);
    }
    
    
    return 0;
}