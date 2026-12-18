import java.util.Scanner;
public class WeightConversionProgram{
    public static void main (String[] args){
Scanner scanner = new Scanner(System.in);
double weight;
double newweight;
int choice;

System.out.println("Welcome to the weight conversion program");
System.out.println("Please choose an option");
System.out.println("1. KGS to LBS");
System.out.println("2LBS to KGS");
choice = scanner.nextInt();


if(choice==1){
    System.out.println("Enter your weight in KGS:");
    weight = scanner.nextDouble();
    newweight = weight * 0.45;

    System.out.println("Your weight in LBS is" +newweight);
}else if(choice == 2){
    System.out.println("Enter your weight in LBS:");
    weight = scanner.nextDouble();
    newweight = weight*2.2;
    System.out.println("Your weight in kgs is:"+newweight);

}

else{
    System.out.println("Please choose a valid option");
}
scanner.close();

    }
}