//there are two type of data type ( 1. primative 2. non-primative )
// 1. primative
// byte short char boolean int long float double
// 2. non-primative
// String Array Class Object  Interface
import java.util.*;
public class Variable{
    public static void main(String[] args){
       int a = 10;
       int b = 20;
       int sum = a + b ;
       System.out.println(sum);

        //input se value lene ka code
        Scanner sc = new Scanner(System.in);
        String name  = sc.next();
        System.out.println(name);

        byte age = 19;
        int phone = 1234567890;
        long phone2 = 123456789100L;
        float pi = 3.14f;
        char letter = '@';
        boolean isAdult = false;

        System.out.println(age);
        System.out.println(phone);
        System.out.println(letter.length());
        System.out.println(phone2);
        System.out.println(pi);
        System.out.println(letter);
        System.out.println(isAdult);

        // take two variable a and b and print their sum.
        int num1 = sc.nextInt();
        int num2 = sc.nextInt();
        int sumOfNum1AndNum2 = a + b ;
        System.out.println(sumOfNum1AndNum2);
    }
}