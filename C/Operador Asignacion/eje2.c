#include<stdio.h>

int main(){
    float celsius;
    float farenheit = 0;
    printf("Ingrese la temperatura en Celsius: ");
    scanf("%f", &celsius);
    farenheit = (9/5) * celsius + 32;
    printf("El valor de la temperatura en FARENHEIT es: %.2f", farenheit);
    return 0;
}