#include <iostream>
#include <fstream>
#include <cstdlib>
#include <cstring>

using namespace std;

// Buffer overflow vulnerability for testing
void processInput(char* input) {
    char buffer[64];
    strcpy(buffer, input);  // Unsafe copy
    cout << "Processed: " << buffer << endl;
}

// Command injection vulnerability for testing
void executeCommand(const char* cmd) {
    char command[256];
    sprintf(command, "echo %s", cmd);
    system(command);
}

// Path traversal vulnerability for testing
string readFile(const string& filename) {
    string path = "./data/" + filename;
    ifstream file(path);
    string content;
    getline(file, content);
    return content;
}

int main(int argc, char* argv[]) {
    cout << "Hello from C++ App!" << endl;
    
    if (argc > 1) {
        processInput(argv[1]);
        executeCommand(argv[1]);
    }
    
    return 0;
}
