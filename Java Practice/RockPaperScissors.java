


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


if(!playerChoice.equals("rock") && !playerChoice.equals("paper") && !playerChoice.equals("scissors")){
System.out.println("Please enter a valid choice");
continue;
}


computerChoice = options[random.nextInt(options.length)];

if(playerChoice.equals(computerChoice)){System.out.println("It is a tie!");
    System.out.println("PlayerChoice  :"+playerChoice);
System.out.println("ComputerChoice    :"+computerChoice);
}

else if((playerChoice.equals("rock") && computerChoice.equals("scissors")) ||
(playerChoice.equals("scissors") && computerChoice.equals("paper")) ||

(playerChoice.equals("paper") && computerChoice.equals("rock")))
  {


System.out.println("You Win!");
System.out.println("PlayerChoice   :"+playerChoice);
System.out.println("ComputerChoice :"+computerChoice);
  }
  else{
    System.out.println("You lose!");
    System.out.println("PlayerChoice   :  "+playerChoice);
System.out.println("ComputerChoice    :    "+computerChoice);
  }


System.out.println("Do you want to stop playing ?(Yes/No):");
String playingChoice = scanner.nextLine().toUpperCase();

if(playingChoice.equalsIgnoreCase("YES")){
    keepPlaying = false;
}


}


System.out.println("Have a great day!");

    }
}





