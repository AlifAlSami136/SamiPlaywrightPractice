import java.util.Scanner;
import java.util.Random;

public class DiceRollingProgram{
    public static void main(String[] args) {
        

Scanner scanner = new Scanner(System.in);
Random random = new Random();

int numofDice;
int total;


System.out.println("Enter the # of dice to roll:");
numofDice = scanner.nextInt();

if(numofDice>0){
    System.out.println("You roll the dice");

    for (int i = 0; i < numofDice; i++){
        int roll = random.nextInt(1,7);
        System.out.println("You rolled "+ roll);
    total += roll;
    }

    System.out.println(total);
}else{
    System.out.println("# of dice must be greater than 0");
}




    }

    static void printDie(int roll){
      string dice1 = """  
      
      ---------
      |       |
      |   ●   |    
      |       |
      ---------
     
     
      """;  

          string dice2 = """  
      
      ---------
      | ●     |
      |       |    
      |     ● |
      ---------
     
     
      """;  

           string dice3 = """  
      
      ---------
      | ●     |
      |   ●   |    
      |     ● |
      ---------
     
     
      """; 

      
           string dice4 = """  
      
      ---------
      | ●   ● |
      |       |    
      | ●   ● |
      ---------
     
     
      """; 

          string dice5 = """  
      
      ---------
      | ●   ● |
      |   ●   |    
      | ●   ● |
      ---------
     
     
      """; 

             string dice6 = """  
      
      ---------
      | ●   ● |
      | ●   ● |    
      | ●   ● |
      ---------
     
     
      """; 

      swtich(roll){
        case 1-> System.out.println(dice1);
        case 1-> System.out.println(dice2);
        case 1-> System.out.println(dice3);
        case 1-> System.out.println(dice4);
        case 1-> System.out.println(dice5);
        case 1-> System.out.println(dice6);

        default-> System.out.println("Invalid roll");
      }






    }
}