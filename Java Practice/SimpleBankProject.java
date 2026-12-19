import java.util.Scanner;

public class SimpleBankingProgram {

    static Scanner scanner = new Scanner(System.in);

    public static void main(String[] args) {
        double balance = 0.0;
        boolean isRunning = true;

        while (isRunning) {
            System.out.println("***************************");
            System.out.println("Welcome to the Java Banking Program");
            System.out.println("1. Check Balance");
            System.out.println("2. Deposit");
            System.out.println("3. Withdraw");
            System.out.println("4. Exit");
            System.out.println("***************************");

            System.out.print("Please choose a valid option: ");
            int choice = scanner.nextInt();

            switch (choice) {
                case 1 -> checkBalance(balance);
                case 2 -> balance += deposit();
                case 3 -> balance -= withdraw(balance);
                case 4 -> isRunning = false;
                default -> System.out.println("Invalid choice");
            }
        }

        System.out.println("Thank you, have a great day!");
        scanner.close();
    }

    static void checkBalance(double balance) {
        System.out.printf("Your current balance is %.2f%n", balance);
    }

    static double deposit() {
        System.out.print("Enter the amount to be deposited: ");
        double amount = scanner.nextDouble();

        if (amount < 0) {
            System.out.println("Amount cannot be negative");
            return 0;
        }
        return amount;
    }

    static double withdraw(double balance) {
        System.out.print("Enter the amount to be withdrawn: ");
        double amount = scanner.nextDouble();

        if (amount > balance) {
            System.out.println("Not enough funds to withdraw");
            return 0;
        } else if (amount < 0) {
            System.out.println("Amount cannot be negative");
            return 0;
        }
        return amount;
    }
}
