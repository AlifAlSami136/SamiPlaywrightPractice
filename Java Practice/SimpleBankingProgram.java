import java.util.Scanner;

public class SimpleBankingProgram {
    static Scanner scanner = new Scanner(System.in);
    static int choice;
    static boolean isRunning = true;
    static double intialBalance = 0.0;

    public static void main(String[] args) {
        
        while(isRunning){
        System.out.println("***************************");
System.out.println("Welcome to the Java Banking Program");
System.out.println("1.Check Balance");
System.out.println("2.Withdraw");
System.out.println("3.Deposit");
System.out.println("4.Exit");

        System.out.println("***************************");

        System.out.println("Please choose a Valid Option:");
        choice = scanner.nextInt();
switch(choice){
    case 1-> checkBalance(intialBalance);
    case 2-> initialBalance = initialBalance + deposit();
    case 3->initialBalance = intialBalance-withdraw(intialBalance);
        case 4-> isRunning=false;
        default -> System.out.println("Invalid choice");
    

}

System.out.println("Thank you have a great day !");

        }

static double checkBalance(double balance){

    System.out.printf("Your current balance is %f.2",intialBalance);
    return 0;}

    static double deposit(){
double amount;

System.out.println("Enter the amount to be deposited:");

amount = scanner.nextDouble();

if(amount<0){
    System.out.println("Amount cannot be negetive");
      return 0;
}else{
    return amount;

}

        return 0;
    }
static double withdraw(double balance){
    double amount;

    System.out.println("Enter amount to be withdrawn:");

    amount = scanner.nextDouble();

    if(amount>balance){System.out.println("Not enough funds to withdraw");}
    else if(amount<0){System.out.println("Amount cannot be negetive");}
    else{return 0;}

return 0;

}
    
}


    


}
