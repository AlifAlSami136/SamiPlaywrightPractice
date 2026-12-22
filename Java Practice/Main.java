// public class Main{
//     public static void main(String[] args){

// int[] numbers = {1,2,3,4,5,6,7,};

// int target = 7;

// for(int i=0; i<numbers.length; i++){
//     if(target == numbers[i]){
//         System.out.println("Target was found at the index of :"+i);
//         break;
//     }




// }
// }

// }

public class Main{
    public static void main(String[] args) {
        System.out.println(average(3,4,5,6));
        
    }

    static double average(double...numbers){
        double sum = 0 ;
        for(double number:numbers){

            sum+=number;
        }
double avg = sum/numbers.length;
return avg;

    }
}