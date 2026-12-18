import java.util.Scanner;
public class TempConversionProgram {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("Enter the temp:");

double temp = scanner.nextDouble();

System.out.println("Do you want to convert your temp into Celsius or Farenhite (C or F )?:");

String input = scanner.nextLine().toUpperCase();


    
       Double newInput= (input.equals("C")) ? (temp - 32) * 5 / 9 : (temp * 5 / 9) + 32;

        System.out.println("Your converted temp is "+newInput+ input);
    }
}
