#include<stdio.h>
#include<stdlib.h>

int main(){
    char tecla;
    printf("PROGRAMA DE BORRADO DE PANTALLA");
    printf("\n-------------------------------\n");
    printf("\n-------------------------------\n");
    printf("Digite el numero 1: ");
    scanf("%c", &tecla);

    if(tecla == '1'){
        system("cls");
        printf("HA FUNCIONADO, LIMPIA PANTALLA...");
    } else {
        printf("\nNO PRESIONO EL NUMERO 1");
        printf("\nPOR FAVOR DIGITE EL NUMERO 1: ");
        scanf("%c", &tecla);
        if (tecla == '1'){
            system("cls");
        } else {
            printf("\nNo funciono");
        }
    
    }


    return 0;
}