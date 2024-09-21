#include<iostream>
using namespace std;
double sum(double a,double b){
    double s=a+b;
    return s;
}
int min(int a, int b){
    if(a<b){
        return a;
    }else{
        return b;
    }
}
int main(){
    cout<<"minimum of two numbers "<<min(34,32)<<endl;
}