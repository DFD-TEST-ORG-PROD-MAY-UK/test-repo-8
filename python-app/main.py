import os
import subprocess
from utils import process_data

def main():
    print("Hello from Python App!")
    user_input = input("Enter command: ")
    # Command injection vulnerability for testing
    result = subprocess.run(user_input, shell=True, capture_output=True)
    print(result.stdout)

def load_config(filename):
    # Path traversal vulnerability for testing
    path = f"./config/{filename}"
    with open(path, 'r') as f:
        return f.read()

if __name__ == "__main__":
    main()
