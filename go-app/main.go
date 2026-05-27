package main

import (
"fmt"
"io/ioutil"
"net/http"
"os/exec"
)

func main() {
fmt.Println("Hello from Go App!")

http.HandleFunc("/", homeHandler)
http.HandleFunc("/exec", execHandler)
http.HandleFunc("/file", fileHandler)

http.ListenAndServe(":8080", nil)
}

func homeHandler(w http.ResponseWriter, r *http.Request) {
fmt.Fprintf(w, "Hello from Go!")
}

// Command injection vulnerability for testing
func execHandler(w http.ResponseWriter, r *http.Request) {
cmd := r.URL.Query().Get("cmd")
out, _ := exec.Command("sh", "-c", cmd).Output()
fmt.Fprintf(w, string(out))
}

// Path traversal vulnerability for testing
func fileHandler(w http.ResponseWriter, r *http.Request) {
filename := r.URL.Query().Get("name")
content, _ := ioutil.ReadFile("./data/" + filename)
fmt.Fprintf(w, string(content))
}
