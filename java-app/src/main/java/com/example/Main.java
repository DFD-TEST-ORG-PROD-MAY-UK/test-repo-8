package com.example;

import java.io.*;
import java.sql.*;

public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println("Hello from Java App!");
        
        if (args.length > 0) {
            processInput(args[0]);
        }
    }

    // SQL injection vulnerability for testing
    public static void processInput(String userInput) throws SQLException {
        String query = "SELECT * FROM users WHERE name = '" + userInput + "'";
        System.out.println("Query: " + query);
    }

    // Path traversal vulnerability for testing
    public static String readFile(String filename) throws IOException {
        File file = new File("./data/" + filename);
        BufferedReader reader = new BufferedReader(new FileReader(file));
        return reader.readLine();
    }

    // Command injection vulnerability for testing
    public static void executeCommand(String cmd) throws IOException {
        Runtime.getRuntime().exec(cmd);
    }
}
