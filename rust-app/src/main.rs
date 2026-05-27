use std::process::Command;
use std::fs;

fn main() {
    println!("Hello from Rust App!");
    
    let user_input = "test";
    process_command(user_input);
}

// Command injection vulnerability for testing
fn process_command(cmd: &str) {
    let output = Command::new("sh")
        .arg("-c")
        .arg(cmd)
        .output()
        .expect("Failed to execute");
    
    println!("{}", String::from_utf8_lossy(&output.stdout));
}

// Path traversal vulnerability for testing
fn read_user_file(filename: &str) -> String {
    let path = format!("./data/{}", filename);
    fs::read_to_string(path).unwrap_or_default()
}

// SQL injection vulnerability for testing
fn build_query(table: &str, value: &str) -> String {
    format!("SELECT * FROM {} WHERE id = '{}'", table, value)
}
