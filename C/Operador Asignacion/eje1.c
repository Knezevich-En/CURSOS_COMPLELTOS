#include <stdio.h>

int main(){
    int a, b, c, d;
    int suma, resta, mult, div;
    printf("Ingrese el valor de 'a': ");
    scanf("%i", &a);
    printf("Ingrese el valor de 'b': ");
    scanf("%i", &b);
    //scanf("%i %i", a, b);
    suma = a + b;
    resta = a - b;
    mult = a * b;
    div = a / b;
    printf("El valor de la suma es: %i", suma);
    printf("\nEl valor de la resta es: %i", resta);
    printf("\nEl valor de la multiplicacion es: %i", mult);
    printf("\nEl valor de la suma es: %i", div);


    return 0;
}