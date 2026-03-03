#include <iostream>
using namespace std;

int main()
{
    int n,sum=0,aver;
    cout<<"enter the size of array";
    cin>>n;
    int arr[n];
    cout<<"enter the elements of array";
    for (int i=0;i<n;i++)
    {
        cin>>arr[i];
    }
    for (int i =0;i<n;i++)
    {
        sum= sum+arr[i];
    }
    cout<<"sum is "<<sum;
    cout<<"average is "<<sum/n;

    return 0;
}