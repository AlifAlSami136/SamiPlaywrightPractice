import java.util.Scanner;
import java.util.Random;



public class RockPaperScissors {
    static Scanner scanner = new Scanner(System.in);
    static Random random= new Random();
    public static void main(String[] args) {
        
String[] options = {"rock","paper","scissors"};
String playerChoice;
String computerChoice;
boolean keepPlaying = true;





while(keepPlaying == true){

System.out.println("*****************************************");
System.out.println("Welcome to the rock paper scissors game!");
System.out.println("*****************************************");
System.out.println("Please choose a valid option(Rock/Paper/Scissors):");
playerChoice=scanner.nextLine().toLowerCase();


if(!playerChoice.equals("Rock") && !playerChoice.equals("Paper") && !playerChoice.equals("Scissors")){
System.out.println("Please enter a valid choice");
}


computerChoice = options[random.nextInt(3)];

if(playerChoice.equals(computerChoice)){System.out.println("It is a tie!");}

else if((playerChoice.equals("rock") && computerChoice.equals("scissors")) ||
(playerChoice.equals("scissors") && computerChoice.equals("paper")) ||

(playerChoice.equals("Paper") && computerChoice.equals("Rock")))
  {

System.out.println("PlayerChoice"+playerChoice);
System.out.println("ComputerChoice"+computerChoice);
System.out.println("You Win!");

  }
  else{
    System.out.println("You lose!");
    System.out.println("PlayerChoice:  "+playerChoice);
System.out.println("ComputerChoice:    "+computerChoice);
  }


System.out.println("Do you want to continue playing ?(Yes/No):");
String playingChoice = scanner.nextLine().toUpperCase();

if(playingChoice == "YES"){
    keepPlaying = false;
}


}


System.out.println("Have a great day!");

    }
}
