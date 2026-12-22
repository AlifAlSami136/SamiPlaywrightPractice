import java.util.Scanner;

public class QuizGame {

    public static void main(String[] args) {
        String[] questions = {
            "Who invented blockchain?",
            "Who is the founder of anthropic?",
            "What is latest version of java?",
            "What do you get after differentiating velocity once?",
            "In which surah did ALLAh SWT mention of the Mi'raj?"
        };

        String[][] options = {
            {"1.William Miller", "2.Henry Goldberg", "3.Satoshi Nakamoto", "4.George Ubunga"},
            {"1.Dario Amodei", "2.Cristiano Ronaldo", "3.Zlatan Ibrahimovic", "4.Chris Olah"},
            {"1.27.0.1.1", "2.27.0.0.1", "3.27.1.1.1", "4.27.0.0.0"},
            {"1.Distance", "2.Acceleration", "3.Inertia", "4.Speed"},
            {"1.Kawsar", "2.Yasin", "3.An-Najm", "4.Kafirun"}
        };

        int[] awnsers = {3, 1, 1, 2, 3};

        int score = 0;
        int guess;
        Scanner scanner = new Scanner(System.in);
        System.out.println("***********************");
        System.out.println("Welcome to the quiz game!");
        System.out.println("**********************************");

        for (int i = 0; i < questions.length; i++) {

            System.out.println(questions[i]);

            for (String option : options[i]) {
                System.out.println(option);
            }

            System.out.println("Enter your guess:");
            guess = scanner.nextInt();

            if (guess == awnsers[i]) {
                System.out.println("CORRECT!");
                score++;
            } else {
                System.out.println("wrong!");
            }
        }

        System.out.println("Your final score is: " + score + " out of: " + questions.length);
        scanner.close();
    }
}