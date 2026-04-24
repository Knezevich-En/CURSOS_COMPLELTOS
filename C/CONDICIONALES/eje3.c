#include <stdio.h>

int main(){
    char nombre[30], signo[20];
    printf("Ingrese si nombre:"); scanf("%s", nombre);
    printf("Ingrese su signo: "); scanf("%s", signo);
    if (strcmp(signo, "aries") == 0)
    {
        printf("Tu nombre es: %s", nombre);
    } else {
        printf("Tu signo no es Aries");
    }
    
    return 0;
}