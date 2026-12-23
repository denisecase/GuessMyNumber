import edu.nwmissouri.guessmynumber.*;
import java.nio.charset.StandardCharsets;
import java.util.Base64;

/** Adapt the feedback methods to a table indexed by outcome and attempt. */
class Export {
    interface Feedback {
        String message(int guess, int secret, int count);
    }

    public static void main(String[] args) {
        export(GuessingGame.class, GuessingGame::determineGuess);
        export(GuessingGameCase.class, GuessingGameCase::calculateMessage);
        export(GuessingGameKonda.class, GuessingGameKonda::guessTheNumber);
        export(GuessingGameVuppala.class, GuessingGameVuppala::calculateMessage);
    }

    static void export(Class<?> type, Feedback feedback) {
        System.out.println(type.getName());
        for (int count = 1; count <= 100; count++) {
            String[] messages = {
                feedback.message(49, 50, count),
                feedback.message(50, 50, count),
                feedback.message(51, 50, count)
            };
            // Only compress to three outcomes if the exact numbers never matter.
            for (int secret = 1; secret <= 100; secret++) {
                for (int guess = 1; guess <= 100; guess++) {
                    String expected = messages[Integer.compare(guess, secret) + 1];
                    if (!expected.equals(feedback.message(guess, secret, count))) {
                        throw new IllegalStateException(type.getName()
                            + " needs more than low/correct/high for guess " + guess
                            + ", secret " + secret + ", count " + count);
                    }
                }
            }
            // Preserve arbitrary punctuation, Unicode and line breaks in one record.
            for (String message : messages) {
                if (message.isBlank()) throw new IllegalStateException("Empty feedback from " + type);
                System.out.println(Base64.getEncoder().encodeToString(message.getBytes(StandardCharsets.UTF_8)));
            }
        }
    }
}
