#include <stdio.h>

int main(){
    char a = 'e'; //Size 1 byte Range: 0 a 255 %c
    short b = -15; // Size 2 byte Range: -128 a 127 %i
    int c = 23; //Size 2  range -32768 a 32767
    unsigned int d = 400; //Size 2 range 0 a 65535 %i
    long e = 262144; // Size 4 range -2147483648 a 214748367 %li
    float f = 10.5; // Sieze 4 %f
    double g = 0.00045; //Size 8 %lf
    long double h = 1e-8; // Size 8 %lf

    printf("El elemento es: %lf", h); 

    return 0;
}