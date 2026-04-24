#include <stdio.h>

#define PI 3.1416

int main(){
    float longitud, radio;
    printf("Ingrese el valor del radio: ");
    scanf("%f", &radio);
    printf("El valor del radio es: %.2f metros", radio);
    longitud = 2 * PI * radio;
    printf("\nEl valor de la longitud de la circunferencia es: %.2f metros", longitud);
    return 0;
}