#include<iostream>
using namespace std;
int digitsum(int n){
    int sumdigit=0;
    while(n>0){
        int lastdigit=n%10;
        n/=10;
        sumdigit+=lastdigit;
    }
    return sumdigit;
}
int main(){
   cout<< digitsum(2345);
}