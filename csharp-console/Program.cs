using System;

namespace ConsoleApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello from C# Console App!");
            string userInput = args.Length > 0 ? args[0] : "default";
            ProcessInput(userInput);
        }

        static void ProcessInput(string input)
        {
            // Potential SQL injection vulnerability for testing
            string query = "SELECT * FROM users WHERE name = '" + input + "'";
            Console.WriteLine($"Query: {query}");
        }
    }
}
