#include<stdio.h>  //ENTRADAS Y SALIDAS
#include<string.h>
#include<math.h>
#include<stdlib.h>

// MACROS: Asignar valor a una variable valor fijo

#define PI 3.1416

int a = 20; //Variable global

int main(){
    int x = 10; //variable local
    float suma = 0;
    

    suma = PI + x;
   
    printf("El valor de la suma es: %.2f", suma);
    return 0;
}