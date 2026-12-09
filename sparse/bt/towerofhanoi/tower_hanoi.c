#include <stdio.h>

void towerOfHanoi(int n, char source,
                  char auxiliary, char destination)
{
    if (n == 1)
    {
        printf("Move disk 1 from %c to %c\n",
               source, destination);
        return;
    }

    towerOfHanoi(n - 1, source, destination, auxiliary);

    printf("Move disk %d from %c to %c\n",
           n, source, destination);

    towerOfHanoi(n - 1, auxiliary, source, destination);
}

int main()
{
    int n;
    int minimumMoves = 1;

    printf("Enter number of disks: ");
    scanf("%d", &n);

    if (n < 1 || n > 20)
    {
        printf("Enter a number between 1 and 20.\n");
        return 0;
    }

    printf("\nTower of Hanoi Steps:\n");

    towerOfHanoi(n, 'A', 'B', 'C');

    for (int i = 0; i < n; i++)
    {
        minimumMoves *= 2;
    }

    minimumMoves -= 1;

    printf("\nMinimum number of moves = %d\n",
           minimumMoves);

    return 0;
}