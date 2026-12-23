# GuessMyNumber

[![Java 25](https://img.shields.io/badge/Java-25-E76F00?logo=openjdk)](pom.xml)
[![Build with Maven](https://img.shields.io/badge/Build-Maven-C71A36?logo=apachemaven)](https://maven.apache.org/)

> A collaborative Java project for practicing refactoring,
> improving code readability, and contributing to a shared codebase.

Each contributor creates their own version of a simple number guessing game.
Explore how different developers approach the same programming challenge.

## Play in Your Browser

Open the deployed game from the repository's **Deployments → github-pages** link.
Pick a tile or type a guess to narrow the range.
Switch **Java implementation** to compare responses to the same guess without starting over.
Expand **View Java source** to see the selected class.

The browser handles the board, input validation, and secret number.
The feedback for each valid guess comes from running the Java methods during the build.

## Getting Started

Open the folder containing [pom.xml](pom.xml) as a Maven project in your Java IDE.
Use JDK 25 and Apache Maven to build the project.

## Challenge

1. Copy [GuessingGame.java](src/main/java/edu/nwmissouri/guessmynumber/GuessingGame.java) into the same folder as `GuessingGameYourName.java`.
2. Replace `YourName` with your name and rename the public class to match the filename without `.java`.
3. Choose a few `TODO` comments in your copy and make the suggested changes.
4. Change each completed `TODO` to `DONE`.
5. Run and test your version of the game.

Leave the starter file and other contributors' versions unchanged.

## Run Your Java Game

Open your copy in your IDE and run its `main` method.
Enter a number from 1 to 100 in the dialog.
Try a low guess, a high guess, and the correct answer to check the feedback and guess count.

## Contribute

Submit a pull request with your version of the game.
Describe what you changed and what you learned.

## GitHub Actions

- [Publish game](.github/workflows/deploy-java-pages.yml) builds the Java project and deploys only `target/pages` on pushes to `main`.
  For setup, select **GitHub Actions** as the source under **Settings → Pages**.
- [Check Links](.github/workflows/links.yml) runs Lychee on pull requests and on the first of each month.

You can also start either workflow from the Actions tab.

## Generate the Browser Game

With Node.js installed alongside the Java tools, run these commands from the repository root.

```shell
mvn -B verify
node pages/export.mjs
```

Open `target/pages/index.html` directly in a browser.
The [HTML template](pages/index.html) alone previews the board without the Java implementations.

To include another class, add one registration in [Export.java](pages/Export.java) and rebuild.

```java
export(GuessingGameYourName.class, GuessingGameYourName::calculateMessage);
```

Use your own class and method names.
The static method must return a string for three integers in order — guess, secret number, and attempt count.
The exporter verifies that feedback depends only on the attempt count and whether the guess is low, correct, or high.
It includes the registered classes' source code in the public page.

### Reuse in Another Java Project

Keep the build, verification, and deployment steps in [the Pages workflow](.github/workflows/deploy-java-pages.yml).
Adjust the Java version lookup and build command for your project.
Replace the feedback adapter with calls to your own Java methods and adapt [the exporter](pages/export.mjs) and browser view to their results.
Generate only public files in `target/pages`.
This approach works best when the possible outputs can be computed ahead of time.

## References

1. [10 Free Java Projects for Beginners 2022 [With Source Code]](https://hackr.io/blog/java-projects) by [Simran Kaur Arora](https://hackr.io/blog/author/simran-arora)
2. [JOptionPane documentation for Java 25](https://docs.oracle.com/en/java/javase/25/docs/api/java.desktop/javax/swing/JOptionPane.html)
3. [Changelog](CHANGELOG.md)
