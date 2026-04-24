#include <stdio.h>

int main(){
    float examen;
    printf("Digite la nota de su examen: "); scanf("%f", &examen);
    
    if (examen > 10.5)
        printf("Usted aprobo el examen");
    else
        printf("No aprobo el examen");
}