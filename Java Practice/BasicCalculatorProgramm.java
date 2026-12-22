import java.util.Scanner;
public class BasicCalculatorProgramm {

    public static void main(String[] args){

        Scanner scanner = new Scanner();


        double a;
        double b;
        char operator;
        double result;

System.out.println("Welcome to the basic terminal Calculator");
System.out.println("Please enter the first Number");
a = scanner.nextInt();
System.out.println("please enter a valid operator(+,-,*,/)");
operator = scanner.next().charAt(0);
System.out.println("Please enter the second Number");
b = scanner.nextInt();


switch(operator){
    case'+'-> result = a+b; 
     case'-'-> result = a-b; 
      case'*'-> result = a*b; 
       case'/'-> result = a/b; 
 default -> System.out.println("Please choose a valid operator");
 
}

System.out.println("The result of the"+operator+"is"+result;);
scanner.close();
    }

    
}
